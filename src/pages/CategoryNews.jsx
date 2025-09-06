import { useLoaderData } from "react-router-dom";
import NewsCard from "../Components/layout-components/NewsCard";

const CategoryNews = () => {
  const { data:news } = useLoaderData();
  console.log(news);

  return (
    <div>
        <h2>Main Navbar components</h2>
      <p>{news.length} New found in this category</p>
      
      <div>
        {
            news.map((singleNews) => (
                <NewsCard key={singleNews._id} news={singleNews}></NewsCard>
            ))
        }
      </div>
    </div>
  );
};

export default CategoryNews;
