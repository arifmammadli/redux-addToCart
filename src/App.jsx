import { useEffect, useState } from "react";
import { getProducts } from "./services";
import ProductCard from "./components/productcard";
import CartPage from "./components/cartpage";

function App() {
  const [products, setProducts] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl md:text-2xl font-bold text-slate-900">
            Products
          </h1>

          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-600">
              Total: <b className="text-slate-900">{products.length}</b>
            </span>

            <button
              onClick={() => setIsCartOpen(true)}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 active:scale-95 transition"
            >
              Cart
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} products={product} />
          ))}
        </div>
      </div>

      {isCartOpen && (
        <div className="fixed inset-0 z-30">
          <div
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-black/40"
          />

          <div className="absolute right-0 top-0 h-full w-full sm:w>=40rem bg-white shadow-2xl border-l">
            <div className="p-4 border-b flex items-center justify-between">
              <p className="font-bold text-slate-900">Your Cart</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="h-9 w-9 rounded-xl border hover:bg-slate-50 active:scale-95 transition grid place-items-center"
              >
                ✕
              </button>
            </div>

            <div className="h-[calc(100%-57px)] overflow-auto">
              <CartPage />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
