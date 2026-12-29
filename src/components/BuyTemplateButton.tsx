export function BuyTemplateButton() {
  const message = encodeURIComponent(
    'Hello, I would like you to build a website for my brand using the Dolor website template (₦650,000).'
  );
  const href = `https://wa.me/2348153691027?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Buy this template for ₦650,000 on WhatsApp"
      className="fixed right-0 top-1/2 -translate-y-1/2 z-[55] flex flex-col items-center justify-center rounded-l-full bg-black/45 backdrop-blur-xl text-white border border-r-0 border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_12px_36px_rgba(0,0,0,0.55)] pl-4 pr-3 py-2 sm:pl-5 sm:pr-4 sm:py-2.5 transition-all duration-150 hover:bg-black/60 hover:border-white/35 hover:-translate-x-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
    >
      <span className="flex items-center gap-1.5 sm:gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 48 48"
          aria-hidden="true"
          className="w-6 h-6 sm:w-8 sm:h-8 shrink-0"
        >
          <path
            fill="#FFFFFF"
            d="M4.868,43.303l2.694-9.835C5.9,30.59,5.026,27.324,5.027,23.979C5.032,13.514,13.548,5,24.014,5c5.079,0.002,9.845,1.979,13.43,5.566c3.584,3.588,5.558,8.356,5.556,13.428c-0.004,10.465-8.522,18.98-18.986,18.98c-0.001,0,0,0,0,0h-0.008c-3.177-0.001-6.3-0.798-9.073-2.311L4.868,43.303z"
          />
          <path
            fill="#25D366"
            d="M24.014,7.9c-8.867,0-16.082,7.211-16.086,16.079c-0.001,2.838,0.742,5.605,2.149,8.046l0.335,0.581l-1.594,5.818l5.973-1.566l0.56,0.332c2.353,1.396,5.048,2.134,7.801,2.135h0.006c8.867,0,16.083-7.212,16.086-16.081c0.002-4.296-1.67-8.336-4.707-11.376C32.356,9.574,28.316,7.902,24.014,7.9z"
          />
          <path
            fill="#FFFFFF"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M19.181,15.862c-0.362-0.805-0.743-0.821-1.087-0.835c-0.282-0.012-0.604-0.011-0.926-0.011c-0.322,0-0.846,0.121-1.289,0.604c-0.443,0.483-1.692,1.652-1.692,4.029c0,2.377,1.732,4.674,1.974,4.996c0.242,0.322,3.344,5.357,8.257,7.295c4.084,1.611,4.915,1.29,5.801,1.209c0.886-0.08,2.859-1.168,3.262-2.297c0.403-1.128,0.403-2.095,0.282-2.297c-0.121-0.201-0.443-0.322-0.926-0.564c-0.483-0.242-2.859-1.411-3.303-1.572c-0.443-0.161-0.765-0.242-1.087,0.242c-0.322,0.483-1.248,1.572-1.53,1.894c-0.282,0.322-0.564,0.363-1.047,0.121c-0.483-0.242-2.04-0.752-3.886-2.398c-1.436-1.281-2.406-2.863-2.688-3.346c-0.282-0.483-0.03-0.745,0.212-0.985c0.217-0.216,0.483-0.564,0.725-0.846c0.242-0.282,0.322-0.483,0.483-0.805c0.161-0.322,0.081-0.604-0.04-0.846C20.511,19.167,19.613,16.824,19.181,15.862z"
          />
        </svg>
        <span className="flex flex-col leading-[1.08] text-left font-title font-semibold tracking-wide text-[9px] sm:text-[11px] uppercase whitespace-nowrap">
          <span>Buy This</span>
          <span>Template</span>
        </span>
      </span>
      <span className="font-body font-light text-[12px] sm:text-[15px] tracking-[0.12em] tabular-nums leading-tight mt-0.5 whitespace-nowrap">
        ₦650,000
      </span>
    </a>
  );
}