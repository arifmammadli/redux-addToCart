import { useDispatch } from "react-redux"

export default function ProductCard({ products }) {
    const dis = useDispatch()
    const addToCart = () => {
        dis({
            type: "ADD_TO_CART",
            payload: products
        })
    }

    return (
        <div className="border p-4 rounded">
            <h3>{products.title}</h3>
            <p>{products.price} $</p>

            <button
                onClick={addToCart}
                className="bg-black text-white px-4 py-2 mt-2"
            >
                Add to Cart
            </button>
        </div>
    );
  
}
