import { useDispatch, useSelector } from "react-redux";
import { REMOVE_FROM_CART } from "../store/actions";

export default function CartPage() {
  const cart = useSelector((state) => state);
  const dis = useDispatch()
  const remove = (id) => {
    dis({
      type: REMOVE_FROM_CART,
      payload: id
    })
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itemsCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl md:text-2xl font-bold text-slate-900">
            Cart
          </h1>

          <div className="text-sm text-slate-600">
            Items: <b className="text-slate-900">{itemsCount}</b>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {cart.length === 0 ? (
          <div className="bg-white border rounded-2xl p-10 text-center shadow-sm">
            <p className="text-lg font-semibold text-slate-900">Cart boşdur</p>
            <p className="text-slate-600 mt-1">
              Məhsul əlavə edəndən sonra burada görünəcək.
            </p>
            <button className="mt-6 px-5 py-3 rounded-xl bg-slate-900 text-white font-medium hover:bg-slate-800 active:scale-95 transition">
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border rounded-2xl p-4 shadow-sm hover:shadow-md transition"
                >
                  <div className="flex gap-4">
                    <div className="h-24 w-24 rounded-xl bg-slate-100 flex items-center justify-center overflow-hidden">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-slate-900 line-clamp-1">
                            {item.title}
                          </p>
                          <p className="text-sm text-slate-500 mt-1">
                            Price: <b className="text-slate-900">${item.price}</b>
                          </p>
                        </div>

                        <p className="font-bold text-slate-900">
                          ${(item.price * item.qty).toFixed(2)}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="inline-flex items-center gap-2 bg-slate-100 rounded-xl px-3 py-2">
                          <span className="text-sm text-slate-600">Qty</span>
                          <span className="text-sm font-semibold text-slate-900">
                            {item.qty}
                          </span>
                        </div>

                        <button 
                        onClick={() => remove(item.id)}
                        className="text-sm font-medium text-rose-600 hover:text-rose-700">
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-white border rounded-2xl p-5 shadow-sm h-fit">
              <h2 className="text-lg font-bold text-slate-900">Summary</h2>

              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="text-slate-900 font-semibold">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className="text-slate-900 font-semibold">$0.00</span>
                </div>

                <div className="border-t pt-3 mt-3 flex justify-between">
                  <span className="font-semibold text-slate-900">Total</span>
                  <span className="font-bold text-slate-900">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
              </div>

              <button className="mt-5 w-full py-3 rounded-xl bg-slate-900 text-white font-medium hover:bg-slate-800 active:scale-95 transition">
                Checkout
              </button>

              <p className="mt-3 text-xs text-slate-500 text-center">
                Secure checkout • No hidden fees
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
