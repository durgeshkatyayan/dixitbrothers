import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function BrandMark({ light = false }) {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <Link to="/" aria-label="Smart Engineer Solar Wala home" className="inline-flex  flex-none items-center">
      {!logoFailed ? (
        <img
          src="/images/smart.jpeg"
          alt="Smart Engineer Solar Wala logo"
          onError={() => setLogoFailed(true)}
          className="md:h-48 md:w-48 w-32 h-32 object-contain "
        />
      ) : (
        <span className={`flex flex-col font-display leading-none tracking-wide ${light ? 'text-white' : 'text-navy'}`}>
          <span className="text-[10px] font-extrabold tracking-[.17em]">SMART ENGINEER</span>
          <span className="mt-1 text-[17px] font-extrabold tracking-[.035em] max-sm:text-[15px]">
            SOLAR WALA<span className="text-solar">.</span>
          </span>
        </span>
      )}
    </Link>
  );
}
