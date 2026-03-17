import Skeleton from "react-loading-skeleton";

function SkeletonCityCard() {

  return (
    <div className="row g-3">
        {Array(24)
          .fill(null)
          .map((_, i) => (
            <div className="col-6 col-sm-4 col-md-3 col-lg-2">
                <div key={i} className="mb-3 d-flex flex-column align-items-center">
                    <Skeleton circle width={35} height={35} className="mb-2" /> {/* icon */}
                    <Skeleton width={80} height={12} className="mb-1" />          {/* label */}
                    <Skeleton width={80} height={12} className="mb-1" />          {/* label */}
                    <Skeleton width={60} height={22} />                            {/* value */}
                </div>
            </div>
          ))}
    </div>
  );
}

export default SkeletonCityCard;