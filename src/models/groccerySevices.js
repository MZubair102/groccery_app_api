import pool from "../config/db.js";

// add grocceryitems to the groccery_items
export const addGrocceryItemsServices = async (groccerydata) => {
  const { name, quantity } = groccerydata;
  const client = await pool.connect();
  try {
    const res = await client.query("INSERT INTO groccery (name,quantity) Values($1,$2) RETURNING* ",
      [name, quantity]);
    return res.rows[0];
  } catch (err) {
    console.log("Error creating groccery items : ", err);
    throw err;
  } finally {
    client.release();
  }
}

// get grocceryitems
export const getGrocceryItemsServices = async () => {
  const client = await pool.connect();
  try {
    const res = await client.query("SELECT * FROM groccery");
    return res.rows;
  } catch (err) {
    console.log("Error getting groccery items : ", err);
    throw err;
  } finally {
    client.release();
  }
}

export const deleteGrocceryItemServices = async (itemid) => {
  const client = await pool.connect();
  //   console.log("Running DELETE query for ID:", id);
  try {
    const result = await client.query(
      "DELETE FROM groccery WHERE id=$1 RETURNING *",
      [itemid]
    );
    console.log("Query Result:", result.rows);
    return result.rowCount === 1 ? result.rows[0] : null;
  } catch (err) {
    console.error("Error deleting grocery item:", err);
    throw err;
  } finally {
    client.release();
  }
};
// update grocceryitems by id
export const updateGrocceryItemsServices = async (name, quantity, itemid) => {
  const client = await pool.connect();
  const query = "UPDATE groccery set name=$1,quantity=$2 WHERE id=$3 RETURNING *";
  try {
    const result = await client.query(query, [name, quantity, itemid]);
    return result.rowCount === 1 ? result.rows[0] : null;
  } catch (err) {
    console.error("Error updating groccery items : ", err);
    throw err;
  } finally {
    client.release();
  }
}