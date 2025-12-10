import { FaArrowLeft } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { CiLock } from "react-icons/ci";

function PayPage() {
  const navaigate = useNavigate();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-16">
      <div className="lg:col-span-3">
        <h1 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white">
          Phương thức thanh toán
        </h1>
        <div className="space-y-4">
          <div className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/50 rounded p-4">
            <label
              className="flex items-start cursor-pointer"
              htmlFor="credit-card"
            >
              <input
                defaultChecked
                className="form-radio text-primary mt-1 focus:ring-primary"
                id="credit-card"
                name="payment_method"
                type="radio"
              />
              <div className="ml-4 flex-grow">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    Thẻ tín dụng/ghi nợ
                  </span>
                  <div className="flex items-center space-x-1">
                    <img
                      alt="Visa"
                      className="h-6"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFtHcQ2PcIwDi0rxjTd95D93YOSVnkcpgi5cf2TYauyEXb4w1DJPhy7DnZI14NOi9BgNwdUciw-byx2yRpJMjnheW2W4ZHZytEtyO9LMf3grHpeYsXMn6kNwB1VLhuoJiGcG6rTueU7MPkiMz7x6A5RMqJG7q6a960F04ZdhQ3DkdTneovH5uhIZmJYU766-mtJbVjxZX_dub-FMCOVbTQZmHzAQqDKTDCDDEqNk5wkUJxckx7ck7M0vVQjKwkMpB4e73SguP0Czw"
                    />
                    <img
                      alt="Mastercard"
                      className="h-6"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDupWsOzM1PUyHEp_UowixBmqHSEzF7z1V8g_FCP-ayWR42Mw6FVKADinuC8Bz8eCPfg_ZQudhcoDSOAgIVjVl6hiwCXQObccv9Se_84BqoU-yYqSBQPVw1UUoPYzDMcjYkoOzUgx0MP-4_kAKBaV2cXIk40meBtAnwgHIl2lwxUOhkE-99y2HUyxGlzzjGlzTjDaIihxlKVuGa61qz5bPFegWJSGMlswDT4P2buD4VQ1FjZdyy4KaubkoFsDFWcBtJ-VyJ51wdoT8"
                    />
                    <img
                      alt="JCB"
                      className="h-6"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfaYYqL8L2iE78EuNCtDsFjNP0xWPpazKqVWvl6yyYXDJSqFIEUFKCM-qN4OwunVlfAef_kD2v9ZdRhCHBdloqIIZokb6D2_JxTPvC0njCd0gpkyzRCs9wIK1rKt4kAEroGdtuOuaU7wQsmpqpP-i6KJkvI2k_RfZtaPMvWkSYfs0rTlT0t1EShwuPpi-2c1EagbPWS_NTeethG1yxHdEmb8l6ZG8jp8f7BGHNwvdYJxHob2l5KUhdUBEZMimhdI1SGgK9SGQlrrY"
                    />
                  </div>
                </div>
                <div className="hidden mt-4 space-y-4">
                  <div>
                    <label
                      className="text-sm font-medium text-slate-700 dark:text-slate-300"
                      htmlFor="card_number"
                    >
                      Số thẻ
                    </label>
                    <input
                      className="p-2 mt-1 block w-full rounded border-slate-300 dark:border-slate-600 bg-background-light dark:bg-slate-800 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
                      id="card_number"
                      placeholder="**** **** **** 1234"
                      type="text"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label
                        className="text-sm font-medium text-slate-700 dark:text-slate-300"
                        htmlFor="expiry_date"
                      >
                        Ngày hết hạn
                      </label>
                      <input
                        className="p-2 mt-1 block w-full rounded border-slate-300 dark:border-slate-600 bg-background-light dark:bg-slate-800 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
                        id="expiry_date"
                        placeholder="MM/YY"
                        type="text"
                      />
                    </div>
                    <div>
                      <label
                        className="text-sm font-medium text-slate-700 dark:text-slate-300"
                        htmlFor="cvc"
                      >
                        Mã CVC
                      </label>
                      <input
                        className="p-2 mt-1 block w-full rounded border-slate-300 dark:border-slate-600 bg-background-light dark:bg-slate-800 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
                        id="cvc"
                        placeholder="123"
                        type="text"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </label>
          </div>
          <div className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/50 rounded p-4">
            <label
              className="flex items-center cursor-pointer"
              htmlFor="e-wallet"
            >
              <input
                className="form-radio text-primary focus:ring-primary"
                id="e-wallet"
                name="payment_method"
                type="radio"
              />
              <div className="ml-4 flex-grow">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    Ví điện tử
                  </span>
                  <div className="flex items-center space-x-2">
                    <img
                      alt="VNPay"
                      className="h-6 rounded-sm"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAxq_KXfQ84ILxdwMviaFoegnNRcLv9Hsm5-1q0rY5wulaqAFASCvh-1jXm-o-1bP0b4fN7-wg9KigyInh5m3GAFliRqRuNXlfvwwOhU2DLp_4ZCUJneCW-lqbN-DHTfwqzGBN5NAbbdRQXuniUOtpl_rkbEsEyhopZMk3hvVlBpAyDylxwZovue1h027B8bxTB0h1q4ACKcX9t0affRrGMCTwAseqynWiKARWUbiQm9Pz5TCs3HO9K-v0ZEPVxx7WMj-iFoDbFIQ"
                    />
                    <img
                      alt="Momo"
                      className="h-6"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCROAVjh4v0r5Xasb19MvwZ8FiVCxpRPOIoL72XnmDuRNVM4umgj325z9atwK7uEORLYd3obVZqCXAuOy05mu61TQYkEhQGKytXhaNGxMmZRDlnN8I8Tz8-dUmZlqqlShKRFAQo8QtRL4xUH5wVKLHfIv66n2eq539eFTUdkYgsC0fZhNClGCMAzwmA14WVKgIlb8UapwZwVOy2eaOSLcblT-0-hgZNmnVsiD4L42F0NyUeRK9mYkTWArcOgSUkDFZHRV0ie3oCOcE"
                    />
                  </div>
                </div>
              </div>
            </label>
          </div>
          <div className="border border-primary bg-green-50 dark:bg-green-900/30 rounded p-4">
            <label className="flex items-center cursor-pointer" htmlFor="cod">
              <input
                className="form-radio text-primary focus:ring-primary"
                id="cod"
                name="payment_method"
                type="radio"
              />
              <span className="ml-4 font-semibold text-slate-900 dark:text-white">
                Thanh toán khi nhận hàng (COD)
              </span>
            </label>
          </div>
        </div>
        <div className="mt-8 flex justify-between items-center">
          <a
            className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors flex items-center gap-1"
            href="#"
            onClick={() => navaigate(-1)}
          >
            <FaArrowLeft className="text-base" />
            Quay lại
          </a>
          <Link to={"/payment/confirm"}>
            <button className="bg-primary text-white font-bold py-3 px-6 rounded hover:bg-green-600 transition-colors shadow-lg shadow-primary/20">
              Hoàn tất đặt hàng
            </button>
          </Link>
        </div>
      </div>
      <div className="lg:col-span-2">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">
            Tóm tắt đơn hàng
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img
                  alt="Red running shoes"
                  className="w-16 h-16 rounded object-cover bg-slate-100"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgCpV3hkTn6U-mvAYIAW1Dp-U7GaJUeBkxvtt93Bw54ch1usmgVWYEZRa6c3_Ha4XIzLapmeOfx0tbxsgr1lfxDd_rnTmCxEQnXSwh1oFQQSZtB4bU0W_VoQ5lbL5HIRYDAkEZDKe2hXgWvAj3IUSHsdI7DtdECLcTEItfeK7nnNqd4QpSe1SZ5Sdczw0FPiZh7DuYePePrknO7gU_NpaCB8zSvy1gfbKETt2Tn9JK71ydRrpl2YLqqV97wzlPePVBUNrlNRp-2UQ"
                />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    Giày chạy bộ năng động
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Màu: Đỏ, Size: 42
                  </p>
                </div>
              </div>
              <p className="font-medium text-slate-800 dark:text-slate-200">
                1.250.000đ
              </p>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img
                  alt="Black over-ear headphones"
                  className="w-16 h-16 rounded object-cover bg-slate-100"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrQ2d0USK_Kn8v4bVL1CA82zpVyjaJ_ItUmKVb93FiKM9KWxyjYDmZucAfeRZdA5vvJoid1otw2E0jIfTv6zjjZeCJvbsqsuGTtgDueJJTSdZo4D3shwW5IV0ci8CTIyGg2J_ZwhxAGGLieKr0HxKrrxjW2cL42394JPPGQIwvxGDWk9kIzcRIracccwzgx6jZsFUkfA7kLOmOPTq-YHqmYnVbMrEA7c2ufYqoSIUrY4RxH6s_RK-vutPm2M6oZn-7ahwXSRzCsTE"
                />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    Tai nghe chống ồn
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Màu: Đen
                  </p>
                </div>
              </div>
              <p className="font-medium text-slate-800 dark:text-slate-200">
                2.800.000đ
              </p>
            </div>
          </div>
          <div className="border-t border-slate-200 dark:border-slate-700 my-4" />
          <div className="space-y-2">
            <div className="flex justify-between text-slate-600 dark:text-slate-300">
              <p>Tạm tính</p>
              <p>4.050.000đ</p>
            </div>
            <div className="flex justify-between text-slate-600 dark:text-slate-300">
              <p>Phí vận chuyển</p>
              <p>30.000đ</p>
            </div>
            <div className="flex justify-between text-slate-600 dark:text-slate-300">
              <p>Thuế (VAT)</p>
              <p>405.000đ</p>
            </div>
          </div>
          <div className="border-t border-slate-200 dark:border-slate-700 my-4" />
          <div className="flex justify-between items-center">
            <p className="text-lg font-bold text-slate-900 dark:text-white">
              Tổng cộng
            </p>
            <p className="text-xl font-bold text-primary">4.485.000đ</p>
          </div>
          <div className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400 flex items-center justify-center gap-2">
            <CiLock className="text-base" />
            <span>Thanh toán an toàn với mã hóa SSL</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PayPage;
