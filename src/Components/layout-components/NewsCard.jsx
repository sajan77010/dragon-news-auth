// const NewsCard = ({news}) => {
//     console.log(news);
//   return <div>{news.title}</div>;
// };

// export default NewsCard;



import { FaStar, FaRegEye, FaShareAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const NewsCard = (props = {} ) => {
    const {news} = props || {};
  return (
    <div className="max-w-full mx-auto border rounded-xl shadow-lg p-4 bg-white">
      {/* Author Info */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/40?img=3"
            alt="author"
            className="w-10 h-10 rounded-full"
          />
          <div>
            <h3 className="text-sm font-semibold">Awlad Hossain</h3>
            <p className="text-xs text-gray-500">2022-08-21</p>
          </div>
        </div>
        <FaShareAlt className="text-gray-500 cursor-pointer hover:text-gray-700" />
      </div>

      {/* Title */}
      <h2 className="mt-3 text-lg font-bold text-gray-800">
        Biden Pledges Nearly $3 Billion To Ukraine In Largest U.S. Military Aid
        Package Yet
      </h2>

      {/* Image */}
      <div className="mt-3">
        <img
          src="https://images.unsplash.com/photo-1557804506-669a67965ba0"
          alt="news"
          className="rounded-lg"
        />
      </div>

      {/* Description */}
      <p className="mt-3 text-sm text-gray-600">
        Wednesday, August 24, 2022 | Tag Cloud Tags: Biden, EU, Euro, Europe,
        Joe Biden, Military, News, Russia, Security, UK, Ukraine, United States,
        Worthy News — U.S. President Joe Biden has announced nearly $3 billion
        in new U.S. military aid...
      </p>
      <Link to={`/news/${news_id}`} className="mt-2 text-orange-500 text-sm font-semibold">
        Read More
      </Link>

      {/* Footer */}
      <div className="flex items-center justify-between mt-3">
        <div className="flex items-center text-orange-500">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <span className="ml-1 text-gray-700 text-sm">4.9</span>
        </div>
        <div className="flex items-center gap-1 text-gray-600 text-sm">
          <FaRegEye /> 499
        </div>
      </div>
    </div>
  );
}

export default NewsCard;
