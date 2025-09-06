import Header from "../../Components/Header/Header";
import NavBar from "../../Components/NavBar/NavBar";
import RightAside from "../../Components/layout-components/RightAside";
import LeftAside from "../../Components/layout-components/LeftAside";
import LatestNews from "../../Components/Latest/LatestNews";
import MainNavbar from "../../Components/layout-components/MainNavbar";

const HomeLayouts = () => {
  return (
    <div>
      <header>
        <Header></Header>
        <section className="w-11/12 mx-auto">
          <LatestNews></LatestNews>
        </section>
      </header>
      <nav className="w-11/12 mx-auto py-2">
        <NavBar></NavBar>
      </nav>
      <main className="w-11/12 mx-auto pt-5 grid md:grid-cols-12 gap-4">
        <aside className="left col-span-3">
          <LeftAside></LeftAside>
        </aside>
        <section className="col-span-6">
          <MainNavbar></MainNavbar>
        </section>
        <aside className="col-span-3">
          <RightAside></RightAside>
        </aside>
      </main>
    </div>
  );
};

export default HomeLayouts;
