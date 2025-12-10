import { FaStar } from "react-icons/fa";
import { MdAddShoppingCart } from "react-icons/md";
import { TbCreditCardFilled } from "react-icons/tb";

function ProductDetailPage() {
  return (
    <main className="layout-container flex h-full grow flex-col">
      <div className="container mx-auto px-4 py-8">
        <div className="layout-content-container flex flex-col w-full">
          {/* Breadcrumbs */}
          <div className="flex flex-wrap gap-2 pb-6">
            <a
              className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal transition-colors"
              href="#"
            >
              Trang chủ
            </a>
            <span className="text-gray-400 dark:text-gray-500 text-sm font-medium leading-normal">
              /
            </span>
            <a
              className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal transition-colors"
              href="#"
            >
              Thời trang nam
            </a>
            <span className="text-gray-400 dark:text-gray-500 text-sm font-medium leading-normal">
              /
            </span>
            <span className="text-gray-900 dark:text-white text-sm font-medium leading-normal">
              Áo Thun Cotton Cao Cấp
            </span>
          </div>
          {/* Product Details Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Left Column: Image Gallery */}
            <div className="flex flex-col gap-4">
              <div
                className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl shadow-sm"
                data-alt="Main view of a premium cotton t-shirt"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDWTPIKNGRA1ykbFRKLp9DNxYKndchsC4K6qsRy08IKpkZ2hdHsks_6xSJOd5uX0x3TWgc7BGeR4Vh6ZlkZ3GFYqvQCcXAsuVSAdADojwFmpmzaeILpnOPK1ZnDBnaeiObq1Gpzfmt6XdhIwfxKQ6xJapb8a_ReIHzM9CWFXAQ1uix_-R402e-jXX3MGn99b8SZhXO7nkgeQkZhm7cjPOVoXEAi_hDVK_ocR7WBxcNTdnx4KCFYhxAMpeAhk_yrJL4vI_vfIS8zc_Y")',
                }}
              />
              <div className="grid grid-cols-4 gap-4">
                <div
                  className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg ring-2 ring-primary ring-offset-2 ring-offset-background-light dark:ring-offset-background-dark cursor-pointer"
                  data-alt="T-shirt thumbnail view 1"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCz8nOdank3HvUVLAGTUkLk3nOPccavTKmVb9qRuimmMHt0VvqtKkz3V0v8wCifhWCKk-Db-BSJMLADgBi_tNlV4QmFSOtTdEEhXGrh2JxH8WC3R1aa0oVMvysm7sVCq3yz3FkWR0ZTsh_KlxWN53sYhMibskWlaIt4bqPZgkBUEy2Oyx2aWnTqYQ_qo8uVPf6bT8snt5c_OAUOkr2ZeZP-kOtbU7dGYNdlHuB_b27lnp9uPUJMLGjLPD4slYqGwJZdA0aGycwUx8o")',
                  }}
                />
                <div
                  className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
                  data-alt="T-shirt thumbnail view 2"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBHQXKHuwefF3LWX1DZphWdGvP1Uu1KlUIJm-221OU3Xc0GNmdQ7ldeeOLC_bkb2-zPsVIK9cqqGfOjVEQykkQTN9aP9nCB5Y5jVguoTXVmnuR0AKSk7udtufJSL1oRjowGssOcXn22v9Jf1p3RGh1ry15sAAI78CHwQTBJf1tVCp7cXr7Q03JcuCshPHymxXs16XApvisfYOJe1_D7Lqi1oBKyV2nJV4Mwo8fdUl2pJ_EGlWVVFyL24maIwa5oajyEatdB4jnx6aw")',
                  }}
                />
                <div
                  className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
                  data-alt="T-shirt thumbnail view 3"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDj1UedfS4pubk7e_iRuQwgmqzx3jqiSpaDmfSAQhpFDFdtgGNR77ipCVbAxBoVqDL3g8osZftzKCTwL-fvTb3q0GcWV_0yr4aJHxK3JuO0utpWyz0bYCPT0rVfJe3mKkLZYjHk1C62voQhQe2ebShh9Y9-Qt7sbmODxpy4_01jEU_MY_u9W42EWcOAvtzlM92lbiKIDaUJ2FPjsGkD9hvO_HO05tBaHPr7U7C2l09-bRXuMMQEZ35xlQuzLxmRrCIsEMBMCZmUwno")',
                  }}
                />
                <div
                  className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
                  data-alt="T-shirt thumbnail view 4"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD7LSuQjLHKCWCW9CiZA7GlfVBkMsB1FZBe1pNogeRqhhEFpPWDCVRG8wFYoLRkNTHTv1R2IeWhbDxxSk-Wx6ZNIr4IgZas7Y7FTCXHmfJXk0UB6KXXX1iwkm-XFBgG7BzLdYyJ3qN4VP4255ykZqUcB40CrT4f4lATLYXd_gkcguccKxHXpqbxbeWxJmaD2pWeXUBXpq60MW9lSHIytf6J-gXkRhVt3ixFcxRk_EjgAScL5sw5Z8Eb4MM-DZ6Cx0qF7SLJnDgL758")',
                  }}
                />
              </div>
            </div>
            {/* Right Column: Product Information */}
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <h1 className="text-gray-900 dark:text-white tracking-tight text-3xl font-extrabold leading-tight">
                  Áo Thun Cotton Cao Cấp
                </h1>
                <p className="text-gray-600 dark:text-gray-300">
                  Sự thoải mái và phong cách vượt thời gian, được làm từ 100%
                  cotton Pima siêu mềm.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-yellow-500">
                  <FaStar className="fill-1" size={20} />
                  <FaStar className="fill-1" size={20} />
                  <FaStar className="fill-1" size={20} />
                  <FaStar className="fill-1" size={20} />
                  <FaStar className="fill-1" size={20} />
                </div>
                <a
                  className="text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors"
                  href="#reviews"
                >
                  (125 đánh giá)
                </a>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-primary">
                  350.000₫
                </span>
                <span className="text-xl font-medium text-gray-400 dark:text-gray-500 line-through">
                  450.000₫
                </span>
              </div>
              <div className="border-t border-gray-200 dark:border-gray-700" />
              {/* Variant Selectors */}
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2 block">
                    Màu sắc:
                    <span className="font-medium text-gray-600 dark:text-gray-400">
                      Đen
                    </span>
                  </label>
                  <div className="flex gap-3">
                    <button
                      className="size-8 rounded-full bg-black ring-2 ring-primary ring-offset-2 ring-offset-background-light dark:ring-offset-background-dark"
                      data-alt="black color option"
                    />
                    <button
                      className="size-8 rounded-full bg-white border border-gray-300"
                      data-alt="white color option"
                    />
                    <button
                      className="size-8 rounded-full bg-blue-900"
                      data-alt="navy color option"
                    />
                    <button
                      className="size-8 rounded-full bg-gray-400"
                      data-alt="gray color option"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2 block">
                    Kích cỡ
                  </label>
                  <div className="flex flex-wrap gap-3">
                    <button className="px-4 py-2 rounded-lg text-sm font-semibold bg-primary/20 hover:bg-primary/30 text-gray-800 dark:text-gray-200">
                      S
                    </button>
                    <button className="px-4 py-2 rounded-lg text-sm font-semibold bg-primary/20 hover:bg-primary/30 text-gray-800 dark:text-gray-200 bg-primary text-gray-900 dark:text-gray-900 ring-2 ring-primary">
                      M
                    </button>
                    <button className="px-4 py-2 rounded-lg text-sm font-semibold bg-primary/20 hover:bg-primary/30 text-gray-800 dark:text-gray-200">
                      L
                    </button>
                    <button className="px-4 py-2 rounded-lg text-sm font-semibold bg-primary/20 hover:bg-primary/30 text-gray-800 dark:text-gray-200">
                      XL
                    </button>
                    <button
                      className="px-4 py-2 rounded-lg text-sm font-semibold bg-primary/20 text-gray-400 dark:text-gray-600 cursor-not-allowed"
                      disabled
                    >
                      XXL
                    </button>
                  </div>
                </div>
              </div>
              {/* CTA Block */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <div className="flex items-center rounded-lg bg-primary/20">
                  <button className="px-4 h-full text-gray-800 dark:text-gray-200 hover:bg-primary/30 rounded-l-lg transition-colors">
                    -
                  </button>
                  <input
                    className="w-12 text-center bg-transparent border-none focus:ring-0 text-gray-900 dark:text-white font-semibold"
                    readOnly
                    type="text"
                    defaultValue={1}
                  />
                  <button className="px-4 h-full text-gray-800 dark:text-gray-200 hover:bg-primary/30 rounded-r-lg transition-colors">
                    +
                  </button>
                </div>
                <button className="flex-1 flex w-full max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 bg-primary text-gray-900 gap-2 text-base font-bold tracking-wide min-w-0 px-6 hover:opacity-90 transition-opacity">
                  <MdAddShoppingCart className="text-xl" />
                  <span>Thêm vào giỏ hàng</span>
                </button>
                <button className="flex-1 flex w-full max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 bg-primary text-gray-900 gap-2 text-base font-bold tracking-wide min-w-0 px-6 hover:opacity-90 transition-opacity">
                  <TbCreditCardFilled className="text-xl" />
                  <span>Mua</span>
                </button>
              </div>
            </div>
          </div>
          {/* Detailed Info & Reviews Tabs */}
          <div className="mt-12 lg:mt-16">
            <div className="border-b border-gray-200 dark:border-gray-700">
              <nav aria-label="Tabs" className="-mb-px flex gap-6">
                <a
                  className="shrink-0 border-b-2 border-primary px-1 pb-4 text-sm font-semibold text-primary"
                  href="#"
                >
                  Mô tả chi tiết
                </a>
                <a
                  className="shrink-0 border-b-2 border-transparent px-1 pb-4 text-sm font-medium text-gray-500 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600 hover:text-gray-700 dark:hover:text-gray-200"
                  href="#"
                >
                  Thông số kỹ thuật
                </a>
                <a
                  className="shrink-0 border-b-2 border-transparent px-1 pb-4 text-sm font-medium text-gray-500 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600 hover:text-gray-700 dark:hover:text-gray-200"
                  href="#reviews"
                >
                  Đánh giá (125)
                </a>
              </nav>
            </div>
            <div className="py-8 text-gray-600 dark:text-gray-300 leading-relaxed space-y-4">
              <p>
                Nâng tầm phong cách hàng ngày của bạn với Áo Thun Cotton Cao Cấp
                của chúng tôi. Được thiết kế cho cả sự thoải mái và độ bền,
                chiếc áo thun này là một món đồ không thể thiếu trong tủ quần
                áo. Được làm từ 100% cotton Pima cao cấp, nó mang lại cảm giác
                mềm mại vượt trội trên da và khả năng thoáng khí tuyệt vời, giúp
                bạn luôn mát mẻ và thoải mái suốt cả ngày.
              </p>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>
                  <span className="font-semibold text-gray-800 dark:text-gray-100">
                    Chất liệu cao cấp:
                  </span>
                  Dệt từ sợi cotton Pima dài, nổi tiếng về độ mềm mại và bền bỉ.
                </li>
                <li>
                  <span className="font-semibold text-gray-800 dark:text-gray-100">
                    Thiết kế hiện đại:
                  </span>
                  Form áo vừa vặn, tôn dáng nhưng vẫn đảm bảo sự thoải mái khi
                  vận động.
                </li>
                <li>
                  <span className="font-semibold text-gray-800 dark:text-gray-100">
                    Bền màu:
                  </span>
                  Công nghệ nhuộm tiên tiến giúp áo giữ màu sắc tươi mới sau
                  nhiều lần giặt.
                </li>
                <li>
                  <span className="font-semibold text-gray-800 dark:text-gray-100">
                    Đa dụng:
                  </span>
                  Dễ dàng phối hợp với quần jean, quần short hoặc mặc lót dưới
                  áo sơ mi, áo khoác.
                </li>
              </ul>
            </div>
          </div>
          {/* Customer Reviews Section */}
          <div className="mt-12 lg:mt-16" id="reviews">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Đánh giá của khách hàng
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center justify-center p-6 rounded-lg bg-primary/10 dark:bg-primary/20">
                <p className="text-5xl font-extrabold text-gray-900 dark:text-white">
                  4.5
                </p>
                <div className="flex items-center my-2 text-yellow-500">
                  <FaStar className="fill-1 mr-1" size={20} />
                  <FaStar className="fill-1 mr-1" size={20} />
                  <FaStar className="fill-1 mr-1" size={20} />
                  <FaStar className="fill-1 mr-1" size={20} />
                  <FaStar className="fill-1" size={20} />
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Dựa trên 125 đánh giá
                </p>
              </div>
              <div className="col-span-1 md:col-span-2 flex flex-col gap-2">
                {/* Rating bars would go here */}
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">5 sao</span>
                  <div className="h-2 flex-1 rounded-full bg-gray-200 dark:bg-gray-700">
                    <div
                      className="h-2 rounded-full bg-yellow-500"
                      style={{ width: "75%" }}
                    />
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    94
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">4 sao</span>
                  <div className="h-2 flex-1 rounded-full bg-gray-200 dark:bg-gray-700">
                    <div
                      className="h-2 rounded-full bg-yellow-500"
                      style={{ width: "15%" }}
                    />
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    19
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">3 sao</span>
                  <div className="h-2 flex-1 rounded-full bg-gray-200 dark:bg-gray-700">
                    <div
                      className="h-2 rounded-full bg-yellow-500"
                      style={{ width: "5%" }}
                    />
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    6
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">2 sao</span>
                  <div className="h-2 flex-1 rounded-full bg-gray-200 dark:bg-gray-700">
                    <div
                      className="h-2 rounded-full bg-yellow-500"
                      style={{ width: "2%" }}
                    />
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    3
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">1 sao</span>
                  <div className="h-2 flex-1 rounded-full bg-gray-200 dark:bg-gray-700">
                    <div
                      className="h-2 rounded-full bg-yellow-500"
                      style={{ width: "3%" }}
                    />
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    4
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-8 flex flex-col gap-6">
              {/* Review 1 */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA0rqX0dFNkRv-2ZEAKv-h149_FxFu44K6sqzv1jAK_pXGkvTLfwU3rrGF6Nk_2iabku_671gBBQkAwytJxo4F-6miVCxkqg7B1zAlf_P_Br0R7sh_7E0yzLOKEnz9UJF-AGSbfNacreXjavv8EdfZgYw-HtELqRpSi-E4tEpzMlTLIArlmH8LV5juFvtma8dAH3o6H0c2uok9FO02NYJ_PnA-ZGnFkwNwt6yBLM-Tdz7TWbQJF-WiOIEZUmTt5SawHgVeD56wiMnc")',
                    }}
                  />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      Nguyễn Văn A
                    </p>
                    <div className="flex items-center text-yellow-500">
                      <FaStar className="fill-1 mr-1" size={16} />
                      <FaStar className="fill-1 mr-1" size={16} />
                      <FaStar className="fill-1 mr-1" size={16} />
                      <FaStar className="fill-1 mr-1" size={16} />
                      <FaStar className="fill-1 mr-1" size={16} />
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  Chất vải cực kỳ mềm mại, mặc rất thích. Form áo đứng dáng,
                  giặt máy nhiều lần vẫn không bị xù lông hay bai dão. Sẽ mua
                  thêm màu khác!
                </p>
              </div>
              {/* Review 2 */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA0rqX0dFNkRv-2ZEAKv-h149_FxFu44K6sqzv1jAK_pXGkvTLfwU3rrGF6Nk_2iabku_671gBBQkAwytJxo4F-6miVCxkqg7B1zAlf_P_Br0R7sh_7E0yzLOKEnz9UJF-AGSbfNacreXjavv8EdfZgYw-HtELqRpSi-E4tEpzMlTLIArlmH8LV5juFvtma8dAH3o6H0c2uok9FO02NYJ_PnA-ZGnFkwNwt6yBLM-Tdz7TWbQJF-WiOIEZUmTt5SawHgVeD56wiMnc")',
                    }}
                  />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      Trần Thị B
                    </p>
                    <div className="flex items-center text-yellow-500">
                      <FaStar className="fill-1 mr-1" size={16} />
                      <FaStar className="fill-1 mr-1" size={16} />
                      <FaStar className="fill-1 mr-1" size={16} />
                      <FaStar className="fill-1 mr-1" size={16} />
                      <FaStar className="fill-1 mr-1" size={16} />
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  Áo đẹp, chất lượng tốt so với giá tiền. Giao hàng nhanh. Chỉ
                  có điều màu xanh navy ở ngoài hơi đậm hơn so với ảnh một chút.
                </p>
              </div>
            </div>
            <div className="mt-8 text-center">
              <button className="flex max-w-sm mx-auto cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-primary/20 text-gray-800 dark:text-gray-200 gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-6 hover:bg-primary/30 transition-colors">
                Xem thêm
              </button>
            </div>
          </div>
          {/* Related Products Section */}
          <div className="mt-16 lg:mt-20">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Có thể bạn cũng thích
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {/* Product Card 1 */}
              <div className="flex flex-col gap-3 group">
                <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg overflow-hidden">
                  <div
                    className="w-full h-full bg-center bg-no-repeat bg-cover group-hover:scale-105 transition-transform duration-300"
                    data-alt="Relaxed fit linen shirt"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAKAh_heSKwOcc0BwYpSQBw20K8UlJplfZ1e668C_p4opmr1hPdv8oIF2Vql7KeoMQ_Iu1B1NU_m60mUI00USZFHQQR525HkgznHLRWPD4FdQOD9jU5VmnUmC-dMh-CcmpZrYHA73vSJngjV6OnsSAG4bpAWrJspwWkCZGPTzUK02Zv-tPbMLZC7LaFM0--aCBV4RvF4pCXNUYUKs1CooZG4KIEIuvmG1Y3aL1We4OloBKM3VDX8oBXCh3p5lYQ3SJ6M0pgYY3C9gc")',
                    }}
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-gray-100">
                    Áo sơ mi Linen
                  </h3>
                  <p className="text-primary font-medium">550.000₫</p>
                </div>
              </div>
              {/* Product Card 2 */}
              <div className="flex flex-col gap-3 group">
                <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg overflow-hidden">
                  <div
                    className="w-full h-full bg-center bg-no-repeat bg-cover group-hover:scale-105 transition-transform duration-300"
                    data-alt="Classic denim jeans"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuByq1mJlwWVOT6giXdomXybZV2FmMr2WLTBBByuSuh9uSZYjnlmSyGW8jufrB1PuvyVNhjL87PsJUa-WfNuldnjMlakepRia5QPxxRwOBssbF28DaVMTah12ZSjPFejuT55U5Ol7ZGEngZyRDGRRg9f55IqAAgQcUHiDb6OxizBZYcwQco51th-bQyk0qQN9XC_q7s5kBKUe5A3jtyh-yFBH3LaDHYgxzxyxO8YRtHg0v_WH9CU81Z-v8FG1P3yx9gwmeB42mbDUJ0")',
                    }}
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-gray-100">
                    Quần Jeans Cổ điển
                  </h3>
                  <p className="text-primary font-medium">790.000₫</p>
                </div>
              </div>
              {/* Product Card 3 */}
              <div className="flex flex-col gap-3 group">
                <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg overflow-hidden">
                  <div
                    className="w-full h-full bg-center bg-no-repeat bg-cover group-hover:scale-105 transition-transform duration-300"
                    data-alt="Casual chino shorts"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuApPZbiGWAILsKRvy0CLUVorbF7dEyXj0gw_Jl1vr6II7psRLun-QHaeTfk_b0EVeKuCB7WfNxlBAp8yiTVuU_0Sb-E3QFejY0GtphJrKD9o08_k-u2IzBO8S3pL_YCT_9y0UCx2y-fpOv3Bo5fYjn8fIFDAho-Cm_0MqqodEGb1WxLn4o7CYOD89AwCnRRbPMo0X55tmZ-MnR9JGmL7OpbHFJMShlycWDvUxdKYAobkIpIIsUImKTjtevRgELwf-whh6LnANgMIrE")',
                    }}
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-gray-100">
                    Quần short Chino
                  </h3>
                  <p className="text-primary font-medium">420.000₫</p>
                </div>
              </div>
              {/* Product Card 4 */}
              <div className="flex flex-col gap-3 group">
                <div className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg overflow-hidden">
                  <div
                    className="w-full h-full bg-center bg-no-repeat bg-cover group-hover:scale-105 transition-transform duration-300"
                    data-alt="Minimalist white sneakers"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAHFBupMuyX_ong3_bQiCshJv-GNdYQKLwoP8vSHlbANStNG91wR--ZBBeTBsl0Ht-UqFK6FFi1bi8C8qC8j5R9KYQbyg22d8Ws-6sjDBu-dTGZ_usGo4iHmQvKVTFuWrJuybAkoFc2KgeRPogA8Wv7RgKuXr6azN-eIX1dVnESFEdtK04hOs6VfUUOID-vIhlm_XQAGTAUYKMepxatYzXb9GemYpFz-Hx0zCdeZqTLFqaeeptyZsVsSS79-p-xtE4COWarmEt8EEU")',
                    }}
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-gray-100">
                    Giày Sneaker Trắng
                  </h3>
                  <p className="text-primary font-medium">1.250.000₫</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetailPage;
