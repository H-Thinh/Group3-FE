import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../slices/cartSlice";
import { productService } from "../../services/productService";
import { cartService } from "../../services/cartService";
import { RootState } from "../../store/store";

function HomePage() {
  
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);

  const [dataProduct, setDataProduct] = useState<
    {
      id: number;
      name_product: string;
      describe: string;
      price: number;
      slug: string;
      stock: number;
      image_product: string;
      id_brand: number;
      id_category: number;
    }[]
  >([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const products = await productService.getProducts();
      
      setDataProduct(products);
    } catch (error) {
      console.error('Lỗi load products:', error);
    }
  };

  const handeAddToCart = async (id: number) => {
    if (!user) {
      alert('Vui lòng đăng nhập để thêm vào giỏ hàng');
      return;
    }

    try {
      await cartService.addToCart(user.id, { [id]: 1 });
      dispatch(addToCart(id));
      alert('Đã thêm vào giỏ hàng!');
    } catch (error: any) {
      alert(error.response?.data?.message || 'Lỗi thêm vào giỏ hàng');
    }
  };

  return (
    <main className="container flex-1 px-4 md:px-10 py-5">
      <section>
        <h2 className="text-2xl font-bold leading-tight tracking-[-0.015em] pb-4">
          Sản phẩm Nổi bật
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {dataProduct.map((product, i) => {
            return (
              <div className="flex h-full flex-1 flex-col gap-4 rounded-xl bg-card-light dark:bg-card-dark shadow-md hover:shadow-xl transition-shadow overflow-hidden group">
                <div className="relative">
                  <div
                    className="w-full bg-center bg-no-repeat aspect-square bg-cover flex flex-col"
                    data-alt="A modern, sleek smartwatch on a neutral background"
                    style={{
                      backgroundImage: `url("${product.image_product}")`,
                    }}
                  />
                  {/* <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">
                    GIẢM GIÁ
                  </div> */}
                </div>
                <div className="flex flex-col flex-1 justify-between p-4 pt-0 gap-4">
                  <div>
                    <p className="text-text-light dark:text-text-dark text-lg font-semibold leading-normal line-clamp-2 mt-2">
                      {product.name_product}
                    </p>
                    <div className="mt-1">
                      {/* <p className="text-text-light/60 dark:text-text-dark/60 text-base font-normal leading-normal line-through">
                        7.500.000đ
                      </p> */}
                      <p className="text-primary text-xl font-bold leading-normal">
                        {product.price}$
                      </p>
                    </div>
                  </div>
                  <button
                    className="flex min-w-[84px] w-full max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary/20 text-text-light dark:text-text-dark text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary hover:text-background-dark transition-colors"
                    onClick={() => handeAddToCart(product.id)}
                  >
                    <span className="truncate">Thêm vào giỏ</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default HomePage;
