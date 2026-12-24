import React, { useEffect, useState } from "react";
import { Container, Stack, Box } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import Button from "@mui/material/Button";
import Rating from "@mui/material/Rating";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";

import { Dispatch } from "@reduxjs/toolkit";
import { Product } from "../../../lib/types/product";
import { setChosenProduct, setRestaurant } from "./slice";
import { retrieveChosenProduct, retrieveRestaurant } from "./selector";
import { createSelector } from "reselect";
import { Link, useParams } from "react-router-dom";
import ProductService from "../../services/ProductService";
import { useDispatch, useSelector } from "react-redux";
import MemberService from "../../services/MemberService";
import { Member } from "../../../lib/types/member";
import { serverApi } from "../../../lib/config";
import { CartItem } from "../../../lib/types/search";
import { ProductCollection } from "../../../lib/enums/product.enum";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PhoneIcon from "@mui/icons-material/Phone";

const actionDispatch = (dispatch: Dispatch) => ({
  setRestaurant: (data: Member) => dispatch(setRestaurant(data)),
  setChosenProduct: (data: Product) => dispatch(setChosenProduct(data)),
});
const chosenProductRetriever = createSelector(
  retrieveChosenProduct,
  (chosenProduct) => ({
    chosenProduct,
  }),
);
const restaurantRetriever = createSelector(
  retrieveRestaurant,
  (restaurant) => ({
    restaurant,
  }),
);

interface ChosenProductProps {
  onAdd: (item: CartItem) => void;
}

export default function ChosenProduct(props: ChosenProductProps) {
  const { onAdd } = props;
  const { productId } = useParams<{ productId: string }>();
  const { setRestaurant, setChosenProduct } = actionDispatch(useDispatch());
  const { chosenProduct } = useSelector(chosenProductRetriever);
  const { restaurant } = useSelector(restaurantRetriever);
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const product = new ProductService();

    product
      .getProduct(productId)
      .then((data) => setChosenProduct(data))
      .catch((err) => console.log(err));

    const member = new MemberService();
    member
      .getRestaurant()
      .then((data) => setRestaurant(data))
      .catch((err) => console.log(err));

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // oldingi mahsulot bir lahza ko'rinib qolmasligi uchun _id ham tekshiriladi
  if (!chosenProduct || chosenProduct._id !== productId) return null;

  const images = chosenProduct.productImages;
  const many = images.length > 1;
  const isDrink = chosenProduct.productCollection === ProductCollection.DRINK;

  return (
    <div className={"chosen-product"}>
      <Container>
        <Link to={"/products"} className={"pd-back"}>
          <ArrowBackIcon fontSize="small" /> Back to products
        </Link>

        <div className={"pd-grid"}>
          <div className={"pd-gallery"}>
            <Swiper
              spaceBetween={10}
              navigation={many}
              thumbs={{
                swiper:
                  thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
              }}
              modules={[FreeMode, Navigation, Thumbs]}
              className="pd-main"
            >
              {images.map((ele, index) => (
                <SwiperSlide key={index}>
                  <img
                    src={`${serverApi}/${ele}`}
                    alt={chosenProduct.productName}
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            {many ? (
              <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={12}
                slidesPerView={4}
                freeMode={true}
                watchSlidesProgress={true}
                modules={[FreeMode, Thumbs]}
                className="pd-thumbs"
              >
                {images.map((ele, index) => (
                  <SwiperSlide key={index}>
                    <img src={`${serverApi}/${ele}`} alt="" />
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : null}
          </div>

          <div className={"pd-info"}>
            <span className={"pd-chip"}>{chosenProduct.productCollection}</span>
            <h1 className={"pd-name"}>{chosenProduct.productName}</h1>

            <div className={"pd-meta"}>
              <Rating name="half-rating" defaultValue={2.5} precision={0.5} />
              <span className={"pd-views"}>
                <RemoveRedEyeIcon fontSize="small" />
                {chosenProduct.productViwes} views
              </span>
            </div>

            <p className={"pd-desc"}>
              {chosenProduct.productDesc
                ? chosenProduct.productDesc
                : "No description"}
            </p>

            <div className={"pd-facts"}>
              <div>
                <span>{isDrink ? "Volume" : "Size"}</span>
                <strong>
                  {isDrink
                    ? `${chosenProduct.productVolume} litre`
                    : chosenProduct.productSize}
                </strong>
              </div>
              <div>
                <span>Category</span>
                <strong>{chosenProduct.productCollection}</strong>
              </div>
            </div>

            <div className={"pd-buy"}>
              <div>
                <span>Price</span>
                <strong>${chosenProduct.productPrice}</strong>
              </div>
              <Button
                variant="contained"
                startIcon={<ShoppingCartIcon />}
                onClick={(e) => {
                  e.stopPropagation();
                  onAdd({
                    _id: chosenProduct._id,
                    quantity: 1,
                    name: chosenProduct.productName,
                    price: chosenProduct.productPrice,
                    image: chosenProduct.productImages[0],
                  });
                }}
              >
                Add To Basket
              </Button>
            </div>

            {restaurant ? (
              <div className={"pd-resto"}>
                <div>
                  <span>Restaurant</span>
                  <strong>{restaurant.memberNick}</strong>
                </div>
                <a href={`tel:${restaurant.memberPhone}`}>
                  <PhoneIcon fontSize="small" />
                  {restaurant.memberPhone}
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </div>
  );
}
