import React from "react";
import {
  faRocket,
  faHandHoldingUsd,
  faUsers,
  faMoneyBillWave,
} from "@fortawesome/free-solid-svg-icons";
import Timeline from "@components/time-line/TimeLineComponent";

const OrderDetailPage: React.FC = () => {
  const timelineData = [
    {
      icon: faRocket,
      title: "Our company starts its operations",
      date: "11 March 2020",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit necessitatibus adipisci, ad alias, voluptate pariatur officia repellendus repellat inventore fugit perferendis totam dolor voluptas et corrupti distinctio maxime corporis optio?",
    },
    {
      icon: faHandHoldingUsd,
      title: "First customer",
      date: "19 March 2020",
      description:
        "Quisque ornare dui nibh, sagittis egestas nisi luctus nec. Sed aliquet laoreet sapien, eget pulvinar lectus maximus vel. Phasellus suscipit porta mattis.",
    },
    {
      icon: faUsers,
      title: "Our team exceeds 10 people",
      date: "24 June 2020",
      description:
        "Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Nulla ullamcorper arcu lacus, maximus facilisis erat pellentesque nec. Duis et dui maximus dui aliquam convallis.",
    },
    {
      icon: faMoneyBillWave,
      title: "Earned the first million $!",
      date: "15 October 2020",
      description:
        "Nulla ac tellus convallis, pulvinar nulla ac, fermentum diam. Sed et urna sit amet massa dapibus tristique non finibus ligula. Nam pharetra libero nibh, id feugiat tortor rhoncus vitae.",
    },
    {
      icon: faMoneyBillWave,
      title: "Earned the first million $!",
      date: "18 October 2020",
      description:
        "Nulla ac tellus convallis, pulvinar nulla ac, fermentum diam. Sed et urna sit amet massa dapibus tristique non finibus ligula. Nam pharetra libero nibh, id feugiat tortor rhoncus vitae.",
    },
  ];

  return (
    <>
      <section className="container-fluid ">
       <div className="row">
        <div className="col-12">
        <h2>Order Details Page</h2>
       </div>
       <div className="col-12">
        <Timeline items={timelineData} />
        </div>
        </div>
      </section>
    </>
  );
};

export default OrderDetailPage;
