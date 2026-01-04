import { sql } from "../config/db.js";

export const getProducts = async (req, res) => {
  try {
    const products = await sql`
      SELECT * FROM products
      ORDER BY created_at DESC;
    `;

    res.status(200).json({
      success: true,
      data: products,
      message: "Products fetched successfully"
    });

  } catch (error) {
    console.log("Error getting Products: ", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong! please try again"
    });
  }
};

export const createProduct = async (req, res) => {
  const { name, price, image } = req.body;

  if (!name || !price || !image) {
    return res.status(400).json({
      success: false,
      message: "All fields are required"
    });
  };

  try {
    const newProduct = await sql`
      INSERT INTO products (name, price, image)
      VALUES (${name}, ${price}, ${image})
      RETURNING *
    `;

    console.log("New Product added: ", newProduct);

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: newProduct[0]
    });

  } catch (error) {
    console.log("Error creating Product: ", error);
    res.status(500).json({
      success: false,
      message: "Something went wwrong! please try again"
    });
  };
};

export const getProduct = async (req, res) => {
  const { id } = req.params;

  if (!id || isNaN(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid product id"
    });
  };

  try {
    const product = await sql`
      select * from products WHERE id=${id};
    `;

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product with given id is not found"
      });
    };

    res.status(200).json({
      success: false,
      data: product[0],
      message: "Product with given id is not found"
    });

  } catch (error) {
    console.log("Error getting a product: ", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong! please try again"
    });
  }
};

export const updateProduct = async (req, res) => {
  const { id } = req.params;
  if (!id || isNaN(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid product id"
    });
  };

  const { name, price, image } = req.body;
  try {
    const updatedProduct = await sql`
      UPDATE products
      SET name=${name}, price=${price}, image=${image}
      where id=${id}
      RETURNING *;
    `;

    if (updatedProduct.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Product with given id is not found"
      });
    };

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: updatedProduct[0]
    });
  } catch (error) {
    console.log("Error updating product: ", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong! please try again"
    });
  }
};

export const deleteProduct = async (req, res) => {
  const { id } = req.params;

  if (!id || isNaN(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid product ID"
    });
  };

  try {
    const deletedProduct = await sql`
      DELETE FROM products
      WHERE id=${id}
      RETURNING *
    `;

    if (deletedProduct.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Product with given id is not found"
      });
    };

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      data: deletedProduct[0]
    });
  } catch (error) {
    console.log("Error deleting Product: ", error);
    res.status(500).json({
      success: false,
      message: "Something Went wrong! please try again."
    });
  }
};