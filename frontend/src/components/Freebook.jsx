import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import list from "../assets/list.json";
import Cards from "./Cards";
import { useEffect, useState } from "react";
import axios from "axios";
function Freebook() {
  const [book, setBook] = useState([]);
  useEffect(() => {
    const getBook = async () => {
      try {
        const res = await axios.get("http://localhost:4001/book");
        const data = res.data.filter((data) => data.category === "Free");
        console.log(data);
        setBook(data);
      } catch (error) {
        console.log(error);
      }
    };
    getBook();
  }, []);

  // const filterData = list.filter((data) => data.category === "Free");

  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        // destop 크기
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        // talet 크기
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        // mobile 크기
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
        <div>
          <h1 className="font-semibold text-xl pb-2">Free Offered Courses</h1>
          <p>
            Lorem, ipsum dolor sit amet consectotur adipisicing elit.
            Accusantium veritatis alias pariatur ad dolor repudiandae eligendi
            corporis nulla non suscipit, iure neque earum?
          </p>
        </div>
        <div className="container">
          <Slider {...settings}>
            {book.map((item) => (
              // 각 데이터를 <Card /> 컴포넌트에 전달
              // props를 이용해 부모 → 자식 데이터를 전달하는 React의 메커니즘
              <Cards item={item} key={item.id} />
            ))}
          </Slider>
        </div>
      </div>
    </>
  );
}

export default Freebook;

/* 
In React, "props" (properties) are a way to pass data from a parent component to a child component.
Props allows components to be dynamic and flexible, once they receive different data and render accordingly.
리액트에서 “props”(properties)는 부모 컴포넌트에서 자식 컴포넌트로 데이터를 전달하는 방법입니다.
Props는 컴포넌트가 **동적(dynamic)**이고 유연(flexible) 하도록 만들어 주며,
서로 다른 데이터를 받을 때마다 그에 맞게 렌더링(render)할 수 있게 해줍니다. 
*/
