import axios from "axios";
import React, { useEffect, useState } from "react";
import ReactPaginate from "react-paginate";
import Loader from "react-js-loader";
function Pagination() {
  const [datas, setDatas] = useState([]);
  const [currentItems, setCurrentItems] = useState([]);
  const [pageCount, setPageCount] = useState(0);
  const [itemOffset, setItemOffset] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const itemsPerPage = 8;
  const getComments = async () => {
    setIsLoading(true);
    const res = await axios.get(
      `https://jsonplaceholder.typicode.com/comments`
    );
    setDatas(res.data);
    setIsLoading(false);
  };
  useEffect(() => {
    getComments();
  }, []);

  // Simulate fetching items from another resources.
  // (This could be items from props; or items loaded in a local state
  // from an API endpoint with useEffect and useState)
  useEffect(() => {
    const endOffset = itemOffset + itemsPerPage;
    console.log(`Loading items from ${itemOffset} to ${endOffset}`);
    setCurrentItems(datas.slice(itemOffset, endOffset));
    setPageCount(Math.ceil(datas.length / itemsPerPage));
  }, [itemOffset, itemsPerPage, datas]);
  // Invoke when user click to request another page.
  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % datas.length;
    setItemOffset(newOffset);

    setIsLoading(true);

    setIsLoading(false);
    // setTimeout(() => {
    //   setIsLoading(false);
    // }, 500);
  };

  return (
    <div className="relative min-h-screen w-full p-5 flex flex-col items-center justify-center">
      {isLoading ? (
        <div
          className="absolute inset-0 bg-gray-400 rounded-md bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-10 border border-gray-100
 grid place-content-center">
          <Loader
            type="spinner-default"
            bgColor={"black"}
            color={"black"}
            //   title={"spinner-default"}
            size={100}
          />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-4 gap-3 mb-10">
            {currentItems.map((data, i) => (
              <div key={i} className="border border-blue-600 rounded-md p-3">
                <h1 className="text-center text-4xl">{data.id}</h1>
                <h1 className="font-bold text-xl">{data.name}</h1>
                <h3>{data.email}</h3>
                <p className="line-clamp-3">{data.body}</p>
              </div>
            ))}


            
          </div>
          {datas.length > 0 && (
            <ReactPaginate
              previousLabel="<"
              nextLabel=">"
              breakLabel="..."
              pageCount={pageCount}
              marginPagesDisplayed={3}
              pageRangeDisplayed={3}
              onPageChange={handlePageClick}
              containerClassName="abosolute buttom-10 flex items-center justify-center gap-3 font-bold cursor-pointer"
              activeLinkClassName="border border-blue-900 px-3 py-2 text-cyan-500 rounded-sm"
              pageLinkClassName="px-3 py-2 rounded-md"
              previousLinkClassName="px-3 py-2"
              nextLinkClassName="px-3 py-2 "
            />
          )}
        </>
      )}
    </div>

    
  );
}

export default Pagination;
