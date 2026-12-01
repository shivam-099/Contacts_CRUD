import Header from "./Header";
import Search from "./Search";
import Card from "./Card";
import Footer from "./Footer";

const Contacts = ({data}) => {
  return (
    <div className="flex flex-col gap-3">
        <div className="fixed top-0 w-full bg-white px-3">
            <Header />
        </div>
        <div className="px-5">
            <Search />
        </div>
        <div className="flex flex-col gap-2 px-5 pb-20">
            <h2 className="font-bold text-gray-600 pb-1.5">All Contacts</h2>
            <Card data={data} />
        </div>

        <div className="fixed bottom-0 w-full">
            <Footer />
        </div>
        
    </div>
  )
}

export default Contacts