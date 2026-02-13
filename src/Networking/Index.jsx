import React, { useState, useEffect } from "react";
import Post from "../Post/Post";
import BasicExample from "./Cards";
import PulseLoader from "react-spinners/PulseLoader";

const Index = () => {
  const [get, setGet] = useState([]);
  const [loading, setLoading] = useState(true);

  const [limitPost, setLimitPost] = useState([]);

  const [loadingMore, setLoadingMore] = useState(false);
  const [itemToShow, setItemToShow] = useState(6);

  useEffect(() => {
    setLimitPost(get.slice(0, itemToShow));
  }, [get, itemToShow]);

  async function Display() {
    try {
      const res = await Post();
      setGet(res.value.post);
    } catch (error) {
      console.log("Error is", error);
    } finally {
      setLoading(false);
    }
  }

  const handleScroll = async () => {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;

    if (
      scrollTop + clientHeight +1>= scrollHeight &&
      itemToShow < get.length
    ) {
      console.log("Reached at the End");

      setLoadingMore(true);

      setTimeout(() => {
        setItemToShow((prev) => prev + 3);
        setLoadingMore(false);
      }, 2000);
    }
  };
 useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [itemToShow, get, loadingMore]);

  useEffect(() => {
    setTimeout(() => {
      Display();
    }, 2000);
  }, []);

  return (
    <>
      <div className="container mt-2">
        {loading ? (
          <div
            className="d-flex justify-content-center align-items-center mt-30 "
            style={{ height: "200px" }}
          >
            <PulseLoader color="navy" />
          </div>
        ) : (
          <div className="row ">
            <h1 style={{ color: "navy" }}>Products Catalog </h1>
            {limitPost.length > 0 &&
              limitPost.map((item) => (
                <div key={item.id} className="col-md-4 mb-3">
                  <BasicExample
                    image={item.image}
                    title={item.title}
                    category={item.category}
                    description={item.description}
                    price={item.price}
                    rate={item.rating.rate}
                  />
                </div>
              ))}
          </div>
        )}
      </div>

      {loadingMore ? (
        <div style={{ textAlign: "center" }}>
          <PulseLoader color="navy" />
        </div>
      ) : null}
    </>
  );
};

export default Index;
