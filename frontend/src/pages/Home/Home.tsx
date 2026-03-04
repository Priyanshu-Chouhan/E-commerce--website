import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchProductRequest } from "../../redux/products/productSlice";
import type { RootState } from "../../redux/store/store";

const Home = () => {

  const dispatch = useDispatch();
  const { products, loading, error } = useSelector(
    (state: RootState) => state.products
  );

  useEffect(() => {
    console.log("Dispatching fetchProductsRequest");
    dispatch(fetchProductRequest());
  }, [dispatch]);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (

    <div className="container mx-auto p-6 bg-gray-50">
      <h1 className="text-3xl font-bold text-center mb-8">Our Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">


        {products.map((p) => (
          <div key={p.id}
            className="bg-white rounded-lg shadow-md 
         overflow-hidden hover:shadow-xl transition-shadow 
         duration-300 flex flex-col">
            <div className="h-48 flex items-center justify-center p-4">
              {<img src={p.image} alt={p.title}
                className="max-h-full object-contain" />}
            </div>
            <div className="p-4 flex-grow">
              <span
                className="text-xs font-semibold text-blue-600 uppercase tracking-wider">
                {p.category}</span>
              <h3
                className="text-sm font-bold mt-2 line-clamp-2 h-10"
              >{p.title}</h3>
              <p
                className="text-gary-500 text-xs mt-2 ine-clamp-3"
              >{p.description}</p>
            </div>
            <div className="p-4 border-t flex justify-between items-center bg-gray-50">
              <span className="text-lg font-bold text-green-600">${p.price}</span>
              <button
                className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition">
                Add to Cart

              </button>
            </div>



          </div>




        ))}
      </div>
    </div>


  );
};

export default Home;