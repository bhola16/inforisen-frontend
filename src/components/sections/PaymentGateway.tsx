import Image from "next/image";

type PaymentMethod = {
  name: string;
  src: string;
};

const payStation: PaymentMethod[] = [
  { name: "Visa", src: "images/paymentGateway/visa.png" },
  { name: "Mastercard", src: "images/paymentGateway/mastercard.png" },
  { name: "American Express", src: "images/paymentGateway/amex.png" },
  { name: "UnionPay", src: "images/paymentGateway/unionpay.png" },
  { name: "bKash", src: "images/paymentGateway/bkash.png" },
  { name: "Nagad", src: "images/paymentGateway/nagad.png" },
  { name: "Rocket", src: "images/paymentGateway/rocket.png" },
  { name: "Upay", src: "images/paymentGateway/upay.png" },
  { name: "OK Wallet", src: "images/paymentGateway/ok.png" },
  { name: "Tap", src: "images/paymentGateway/tap.png" },
  { name: "Islamic Wallet", src: "images/paymentGateway/islamic.png" },
  { name: "CellFin", src: "images/paymentGateway/cellfin.png" },
  { name: "MTB", src: "images/paymentGateway/mtb.png" },
  { name: "CityTouch", src: "images/paymentGateway/citytouch.png" },
  { name: "Dmoney", src: "images/paymentGateway/dmoney.png" },
  { name: "MCash", src: "images/paymentGateway/mcash.png" },
];

const epsPayment: PaymentMethod[] = [
  { name: "Visa", src: "images/paymentGateway/visa.png" },
  { name: "Mastercard", src: "images/paymentGateway/mastercard.png" },
  { name: "American Express", src: "images/paymentGateway/amex.png" },
  { name: "DBL Nexus", src: "images/paymentGateway/dbl-nexus.png" },
  { name: "UnionPay", src: "images/paymentGateway/unionpay.png" },
  { name: "Rocket", src: "images/paymentGateway/rocket.png" },
  { name: "OK Wallet", src: "images/paymentGateway/ok.png" },
  { name: "bKash", src: "images/paymentGateway/bkash.png" },
  { name: "Tap", src: "images/paymentGateway/tap.png" },
  { name: "MeghnaPay", src: "images/paymentGateway/meghna-pay.png" },
  { name: "Nagad", src: "images/paymentGateway/nagad.png" },
  { name: "MCash", src: "images/paymentGateway/mcash.png" },
  { name: "Upay", src: "images/paymentGateway/upay.png" },
  { name: "CellFin", src: "images/paymentGateway/cellfin.png" },
];


const PaymentCard = ({ item }: { item: PaymentMethod }) => (
  <div
    title={item.name}
    className="group/card relative flex h-[100px] w-full min-w-0 items-center justify-center overflow-hidden rounded-xl border border-[#8F542E] bg-black p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#D27E45] hover:shadow-[0_0_18px_rgba(210,126,69,0.25)]">
    {/* Card Background Image */}
    <Image
      src="/images/paymentGateway/card-bg.png"
      alt=""
      aria-hidden="true"
      fill
      sizes="155px"
      className="pointer-events-none object-cover opacity-70 transition-opacity duration-300 group-hover/card:opacity-100"
    />

    {/* Payment Logo */}
    <Image
      src={`/${item.src}`}
      alt={item.name}
      width={66}
      height={40}
      className="relative z-10 h-full w-full object-contain transition-transform duration-300 group-hover/card:scale-110"
    />
  </div>
);

const PaymentGateways = () => {
  return (
    <section className="w-full mx-auto max-w-[1920px] bg-black px-4 py-20 sm:px-6 lg:py-25">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-24 lg:gap-[150px]">
        {/* Pay Station */}
        <div className="relative flex min-h-[380px] w-full items-center rounded-[20px] border-2 border-[#D27E45] bg-black p-5 pt-20 sm:p-8 sm:pt-20 lg:h-[320px] lg:min-h-0 lg:p-10 lg:pt-10">
          {/* Pay Station Badge */}
          <div className="absolute left-[10%] top-[-25px] z-20 flex h-[87px] w-[210px] -translate-y-1/2 flex-col items-start justify-center gap-1 rounded-2xl bg-black">
            <h2 className="text-base font-semibold text-white">Verified By</h2>

            <Image
              src="/images/paymentGateway/pay-station.png"
              alt="Pay Station"
              width={183}
              height={57}
              className="h-auto w-[183px] object-contain"
            />
          </div>

          {/* Payment Cards */}
          <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {payStation.map((item, index) => (
              <PaymentCard key={`${item.name}-${index}`} item={item} />
            ))}
          </div>
        </div>

        {/* EPS Payment */}
        <div className="relative flex min-h-[380px] w-full items-center rounded-[20px] border-2 border-[#D27E45] bg-black p-5 pt-16 sm:p-8 sm:pt-16 lg:h-[320px] lg:p-[40px]">
          {/* EPS Badge */}
          <div className="absolute left-[28%] top-[-15px] z-20 flex h-[108px] w-[410px] max-w-[85%] -translate-y-1/2 items-center justify-center gap-3 rounded-2xl bg-black px-4 sm:left-[64px]">
            <Image
              src="/images/paymentGateway/pay-with.png"
              alt="Pay With"
              width={170}
              height={68}
              className="h-full w-auto max-w-[45%] object-contain"
            />

            <Image
              src="/images/paymentGateway/eps.png"
              alt="EPS"
              width={190}
              height={100}
              className="h-full w-auto max-w-[50%] object-contain"
            />
          </div>

          {/* Payment Cards */}
          <div className="grid w-full grid-cols-2 gap-[12px] sm:grid-cols-4 lg:grid-cols-7">
            {epsPayment.map((item, index) => (
              <PaymentCard key={`eps-${item.name}-${index}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentGateways;
