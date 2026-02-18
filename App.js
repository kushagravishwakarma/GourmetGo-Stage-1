import React from 'react';
import ReactDOM from 'react-dom/client';


const HeaderComponent = () => {
    return (
        <header>
            <div className="header">
                
                    <div className="logo-container" >
                        <img 
                            src="https://thumbs.dreamstime.com/b/gourmet-classic-fine-cuisine-ingredients-29835342.jpg"
                            alt="Logo" 
                        /> 
                        <div className="logo-text">GourmetGo</div>
                    </div>
                
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Contact</a></li>
                    <li><a href="#">Services</a></li>
                    <li><a href="#">Cart</a></li>
                </ul>
            </div>
        </header>
    );
};

const resturantList=[
{
"info": {
"id": "221897",
"name": "Burger King",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/18/51e10ced-ea21-45f6-8e8f-008b854d85f5_221897.jpg",
"locality": "South X Mall",
"areaName": "Kidwai Nagar",
"costForTwo": "₹350 for two",
"cuisines": [
"Burgers",
"American"
],
"avgRating": 4.5,
"parentId": "166",
"avgRatingString": "4.5",
"totalRatingsString": "29K+",
"sla": {
"deliveryTime": 26,
"lastMileTravel": 3.6,
"serviceability": "SERVICEABLE",
"slaString": "25-30 mins",
"lastMileTravelString": "3.6 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2025-06-29 04:00:00",
"opened": true
},
"badges": {},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"imageBased": {},
"textBased": {},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "ITEMS",
"subHeader": "AT ₹139"
},
"loyaltyDiscoverPresentationInfo": {
"logoCtx": {
"text": "BENEFITS",
"logo": "v1634558776/swiggy_one/OneLogo_3x.png"
},
"freedelMessage": "FREE DELIVERY"
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "4.7",
"ratingCount": "999"
},
"source": "GOOGLE",
"sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
},
"analytics": {
"context": "seo-data-a9f26933-9bcf-4793-b4d7-de4dbca22dae"
},
"cta": {
"link": "https://www.swiggy.com/city/kanpur/burger-king-south-x-mall-kidwai-nagar-rest221897",
"type": "WEBLINK"
}
},
{
"info": {
"id": "435684",
"name": "Pizza Hut",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/9/887f21b7-c737-4817-b8e3-5f6ae4c746f9_435684.JPG",
"locality": "W1 Block",
"areaName": "Saket Nagar",
"costForTwo": "₹350 for two",
"cuisines": [
"Pizzas"
],
"avgRating": 4.3,
"parentId": "721",
"avgRatingString": "4.3",
"totalRatingsString": "3.6K+",
"sla": {
"deliveryTime": 21,
"lastMileTravel": 1.6,
"serviceability": "SERVICEABLE",
"slaString": "20-25 mins",
"lastMileTravelString": "1.6 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2025-06-29 05:00:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "bolt/big%20rx%20listing%2015%20mins%20.png",
"description": "bolt!"
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"imageBased": {
"badgeObject": [
{
"attributes": {
"description": "bolt!",
"imageId": "bolt/big%20rx%20listing%2015%20mins%20.png"
}
}
]
},
"textBased": {},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "₹65 OFF",
"subHeader": "ABOVE ₹199",
"discountTag": "FLAT DEAL",
"headerTypeV2": 12
},
"loyaltyDiscoverPresentationInfo": {
"logoCtx": {
"text": "BENEFITS",
"logo": "v1634558776/swiggy_one/OneLogo_3x.png"
},
"freedelMessage": "FREE DELIVERY"
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "--"
}
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
},
"analytics": {
"context": "seo-data-a9f26933-9bcf-4793-b4d7-de4dbca22dae"
},
"cta": {
"link": "https://www.swiggy.com/city/kanpur/pizza-hut-w1-block-saket-nagar-rest435684",
"type": "WEBLINK"
}
},
{
"info": {
"id": "130182",
"name": "Domino's Pizza",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/14/a1d116c2-43d6-45fd-90ba-00023dff38ce_130182.JPG",
"locality": "Juhi Kalan",
"areaName": "Saket Nagar",
"costForTwo": "₹400 for two",
"cuisines": [
"Pizzas",
"Italian",
"Pastas",
"Desserts"
],
"avgRating": 4.4,
"parentId": "2456",
"avgRatingString": "4.4",
"totalRatingsString": "4.7K+",
"sla": {
"deliveryTime": 25,
"lastMileTravel": 1.5,
"serviceability": "SERVICEABLE",
"slaString": "20-25 mins",
"lastMileTravelString": "1.5 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2025-06-28 23:59:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "bolt/big%20rx%20listing%2015%20mins%20.png",
"description": "bolt!"
},
{
"imageId": "Rxawards/_CATEGORY-Pizza.png",
"description": "Delivery!"
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"imageBased": {
"badgeObject": [
{
"attributes": {
"description": "bolt!",
"imageId": "bolt/big%20rx%20listing%2015%20mins%20.png"
}
},
{
"attributes": {
"description": "Delivery!",
"imageId": "Rxawards/_CATEGORY-Pizza.png"
}
}
]
},
"textBased": {},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "ITEMS",
"subHeader": "AT ₹119"
},
"loyaltyDiscoverPresentationInfo": {
"logoCtx": {
"text": "BENEFITS",
"logo": "v1634558776/swiggy_one/OneLogo_3x.png"
},
"freedelMessage": "FREE DELIVERY"
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "4.1",
"ratingCount": "3.3K+"
},
"source": "GOOGLE",
"sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
},
"analytics": {
"context": "seo-data-a9f26933-9bcf-4793-b4d7-de4dbca22dae"
},
"cta": {
"link": "https://www.swiggy.com/city/kanpur/dominos-pizza-juhi-kalan-saket-nagar-rest130182",
"type": "WEBLINK"
}
},
{
"info": {
"id": "816861",
"name": "Bakingo",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/17/17f9bee6-947a-4a3f-bd9e-1683a9aae7e3_816861.JPG",
"locality": "Juhi Kalan",
"areaName": "Kanpur Tehsil",
"costForTwo": "₹299 for two",
"cuisines": [
"Bakery",
"Desserts",
"Beverages",
"Snacks"
],
"avgRating": 4.7,
"parentId": "3818",
"avgRatingString": "4.7",
"totalRatingsString": "2.9K+",
"sla": {
"deliveryTime": 19,
"lastMileTravel": 1.4,
"serviceability": "SERVICEABLE",
"slaString": "15-20 mins",
"lastMileTravelString": "1.4 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2025-06-29 01:00:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "Rxawards/_CATEGORY-Desserts.png",
"description": "Delivery!"
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"imageBased": {
"badgeObject": [
{
"attributes": {
"description": "Delivery!",
"imageId": "Rxawards/_CATEGORY-Desserts.png"
}
}
]
},
"textBased": {},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "₹165 OFF",
"subHeader": "ABOVE ₹899",
"discountTag": "FLAT DEAL",
"headerTypeV2": 12
},
"loyaltyDiscoverPresentationInfo": {
"logoCtx": {
"text": "BENEFITS",
"logo": "v1634558776/swiggy_one/OneLogo_3x.png"
},
"freedelMessage": "FREE DELIVERY"
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "4.7",
"ratingCount": "164"
},
"source": "GOOGLE",
"sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
},
"analytics": {
"context": "seo-data-a9f26933-9bcf-4793-b4d7-de4dbca22dae"
},
"cta": {
"link": "https://www.swiggy.com/city/kanpur/bakingo-juhi-kalan-kanpur-tehsil-rest816861",
"type": "WEBLINK"
}
},
{
"info": {
"id": "699597",
"name": "Chinese Wok",
"cloudinaryImageId": "e0839ff574213e6f35b3899ebf1fc597",
"locality": "Kidwai Nagar",
"areaName": "South X Mall",
"costForTwo": "₹250 for two",
"cuisines": [
"Chinese",
"Asian",
"Tibetan",
"Desserts"
],
"avgRating": 4.3,
"parentId": "61955",
"avgRatingString": "4.3",
"totalRatingsString": "875",
"sla": {
"deliveryTime": 28,
"lastMileTravel": 3.7,
"serviceability": "SERVICEABLE",
"slaString": "25-30 mins",
"lastMileTravelString": "3.7 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2025-06-29 01:00:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "Rxawards/_CATEGORY-Chinese.png",
"description": "Delivery!"
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"imageBased": {
"badgeObject": [
{
"attributes": {
"description": "Delivery!",
"imageId": "Rxawards/_CATEGORY-Chinese.png"
}
}
]
},
"textBased": {},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "₹165 OFF",
"subHeader": "ABOVE ₹849",
"discountTag": "FLAT DEAL",
"headerTypeV2": 12
},
"loyaltyDiscoverPresentationInfo": {
"logoCtx": {
"text": "BENEFITS",
"logo": "v1634558776/swiggy_one/OneLogo_3x.png"
},
"freedelMessage": "FREE DELIVERY"
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "--"
}
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
},
"analytics": {
"context": "seo-data-a9f26933-9bcf-4793-b4d7-de4dbca22dae"
},
"cta": {
"link": "https://www.swiggy.com/city/kanpur/chinese-wok-kidwai-nagar-south-x-mall-rest699597",
"type": "WEBLINK"
}
},
{
"info": {
"id": "786609",
"name": "Baskin Robbins - Ice Cream Desserts",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/4/24/b3a4b2c3-91b4-447b-bd48-f0466e9c710d_786609.JPG",
"locality": "Kanpur",
"areaName": "Lajpat Nagar",
"costForTwo": "₹250 for two",
"cuisines": [
"Desserts",
"Ice Cream"
],
"avgRating": 4.6,
"veg": true,
"parentId": "5588",
"avgRatingString": "4.6",
"totalRatingsString": "91",
"sla": {
"deliveryTime": 23,
"lastMileTravel": 2.9,
"serviceability": "SERVICEABLE",
"slaString": "20-25 mins",
"lastMileTravelString": "2.9 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2025-06-28 23:59:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "bolt/big%20rx%20listing%2015%20mins%20.png",
"description": "bolt!"
},
{
"imageId": "Rxawards/_CATEGORY-Ice-creams.png",
"description": "Delivery!"
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"imageBased": {
"badgeObject": [
{
"attributes": {
"description": "bolt!",
"imageId": "bolt/big%20rx%20listing%2015%20mins%20.png"
}
},
{
"attributes": {
"description": "Delivery!",
"imageId": "Rxawards/_CATEGORY-Ice-creams.png"
}
}
]
},
"textBased": {},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "₹65 OFF",
"subHeader": "ABOVE ₹249",
"discountTag": "FLAT DEAL",
"headerTypeV2": 12
},
"loyaltyDiscoverPresentationInfo": {
"logoCtx": {
"text": "BENEFITS",
"logo": "v1634558776/swiggy_one/OneLogo_3x.png"
},
"freedelMessage": "FREE DELIVERY"
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "--"
}
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
},
"analytics": {
"context": "seo-data-a9f26933-9bcf-4793-b4d7-de4dbca22dae"
},
"cta": {
"link": "https://www.swiggy.com/city/kanpur/baskin-robbins-ice-cream-desserts-lajpat-nagar-rest786609",
"type": "WEBLINK"
}
},
{
"info": {
"id": "786613",
"name": "KFC",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2024/12/9/6bb9a43b-1a4b-4ed4-8740-802ab9fa4893_786613.JPG",
"locality": "M Block",
"areaName": "Kidwai Nagar",
"costForTwo": "₹400 for two",
"cuisines": [
"Burgers",
"Fast Food",
"Rolls & Wraps"
],
"avgRating": 4.3,
"parentId": "547",
"avgRatingString": "4.3",
"totalRatingsString": "1.6K+",
"sla": {
"deliveryTime": 25,
"lastMileTravel": 3.5,
"serviceability": "SERVICEABLE",
"slaString": "25-30 mins",
"lastMileTravelString": "3.5 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2025-06-29 02:00:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "Rxawards/_CATEGORY-Burger.png",
"description": "Delivery!"
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"imageBased": {
"badgeObject": [
{
"attributes": {
"description": "Delivery!",
"imageId": "Rxawards/_CATEGORY-Burger.png"
}
}
]
},
"textBased": {},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "65% OFF",
"subHeader": "UPTO ₹125",
"headerTypeV2": 12
},
"loyaltyDiscoverPresentationInfo": {
"logoCtx": {
"text": "BENEFITS",
"logo": "v1634558776/swiggy_one/OneLogo_3x.png"
},
"freedelMessage": "FREE DELIVERY"
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "--"
}
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
},
"analytics": {
"context": "seo-data-a9f26933-9bcf-4793-b4d7-de4dbca22dae"
},
"cta": {
"link": "https://www.swiggy.com/city/kanpur/kfc-m-block-kidwai-nagar-rest786613",
"type": "WEBLINK"
}
},
{
"info": {
"id": "75142",
"name": "Sagar Ratna",
"cloudinaryImageId": "skyo2balygiwsdbq789r",
"locality": "Lajpat Nagar",
"areaName": "Lajpat Nagar",
"costForTwo": "₹250 for two",
"cuisines": [
"South Indian",
"Chinese",
"Thalis",
"Desserts"
],
"avgRating": 4.3,
"veg": true,
"parentId": "793",
"avgRatingString": "4.3",
"totalRatingsString": "10K+",
"sla": {
"deliveryTime": 29,
"lastMileTravel": 2.7,
"serviceability": "SERVICEABLE",
"slaString": "25-30 mins",
"lastMileTravelString": "2.7 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2025-06-28 23:00:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "bolt/big%20rx%20listing%2015%20mins%20.png",
"description": "bolt!"
},
{
"imageId": "Rxawards/_CATEGORY-South%20Indian.png",
"description": "Delivery!"
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"imageBased": {
"badgeObject": [
{
"attributes": {
"description": "bolt!",
"imageId": "bolt/big%20rx%20listing%2015%20mins%20.png"
}
},
{
"attributes": {
"description": "Delivery!",
"imageId": "Rxawards/_CATEGORY-South%20Indian.png"
}
}
]
},
"textBased": {},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "₹50 OFF",
"subHeader": "ABOVE ₹249",
"discountTag": "FLAT DEAL"
},
"loyaltyDiscoverPresentationInfo": {
"logoCtx": {
"text": "BENEFITS",
"logo": "v1634558776/swiggy_one/OneLogo_3x.png"
},
"freedelMessage": "FREE DELIVERY"
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "4.0",
"ratingCount": "4.1K+"
},
"source": "GOOGLE",
"sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
},
"analytics": {
"context": "seo-data-a9f26933-9bcf-4793-b4d7-de4dbca22dae"
},
"cta": {
"link": "https://www.swiggy.com/city/kanpur/sagar-ratna-lajpat-nagar-rest75142",
"type": "WEBLINK"
}
},
{
"info": {
"id": "262891",
"name": "Wow! Momo",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/9/4dde40ae-c4f4-4b89-b7e7-477ebbf12cd0_262891.JPG",
"locality": "Govind Nagar",
"areaName": "Nandlal Chawraha",
"costForTwo": "₹300 for two",
"cuisines": [
"Momos",
"Chinese",
"fastfood",
"Asian",
"Beverages"
],
"avgRating": 4.4,
"parentId": "1776",
"avgRatingString": "4.4",
"totalRatingsString": "4.4K+",
"sla": {
"deliveryTime": 14,
"lastMileTravel": 0.5,
"serviceability": "SERVICEABLE",
"slaString": "10-15 mins",
"lastMileTravelString": "0.5 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2025-06-29 03:00:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "bolt/big%20RX%20listing%2018px.png",
"description": "bolt!"
},
{
"imageId": "Rxawards/_CATEGORY-Chinese.png",
"description": "Delivery!"
},
{
"imageId": "Ratnesh_Badges/Rx_Awards_2025/Momo.png",
"description": "Delivery!"
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"imageBased": {
"badgeObject": [
{
"attributes": {
"description": "bolt!",
"imageId": "bolt/big%20RX%20listing%2018px.png"
}
},
{
"attributes": {
"description": "Delivery!",
"imageId": "Rxawards/_CATEGORY-Chinese.png"
}
},
{
"attributes": {
"description": "Delivery!",
"imageId": "Ratnesh_Badges/Rx_Awards_2025/Momo.png"
}
}
]
},
"textBased": {},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "₹165 OFF",
"subHeader": "ABOVE ₹649",
"discountTag": "FLAT DEAL",
"headerTypeV2": 12
},
"loyaltyDiscoverPresentationInfo": {
"logoCtx": {
"text": "BENEFITS",
"logo": "v1634558776/swiggy_one/OneLogo_3x.png"
},
"freedelMessage": "FREE DELIVERY"
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "--"
}
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
},
"analytics": {
"context": "seo-data-a9f26933-9bcf-4793-b4d7-de4dbca22dae"
},
"cta": {
"link": "https://www.swiggy.com/city/kanpur/wow-momo-govind-nagar-nandlal-chawraha-rest262891",
"type": "WEBLINK"
}
},
{
"info": {
"id": "715528",
"name": "The Belgian Waffle Co.",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/1/17/6bacfd30-358a-417c-8957-4f5fa0b6312c_715528.JPG",
"locality": "BLOCK 4",
"areaName": "GOVIND NAGAR",
"costForTwo": "₹200 for two",
"cuisines": [
"Waffle",
"Desserts",
"Ice Cream"
],
"avgRating": 4.7,
"veg": true,
"parentId": "2233",
"avgRatingString": "4.7",
"totalRatingsString": "391",
"sla": {
"deliveryTime": 15,
"lastMileTravel": 0.8,
"serviceability": "SERVICEABLE",
"slaString": "10-15 mins",
"lastMileTravelString": "0.8 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2025-06-29 01:00:00",
"opened": true
},
"badges": {},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"imageBased": {},
"textBased": {},
"textExtendedBadges": {}
}
},
"loyaltyDiscoverPresentationInfo": {
"logoCtx": {
"text": "BENEFITS",
"logo": "v1634558776/swiggy_one/OneLogo_3x.png"
},
"freedelMessage": "FREE DELIVERY"
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "--"
}
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
},
"analytics": {
"context": "seo-data-a9f26933-9bcf-4793-b4d7-de4dbca22dae"
},
"cta": {
"link": "https://www.swiggy.com/city/kanpur/the-belgian-waffle-co-block-4-govind-nagar-rest715528",
"type": "WEBLINK"
}
},
{
"info": {
"id": "418308",
"name": "La Pino'z Pizza",
"cloudinaryImageId": "oeep8b6afbcw6eczqkf8",
"locality": "E Block",
"areaName": "Kidwai Nagar",
"costForTwo": "₹200 for two",
"cuisines": [
"Pizzas",
"Pastas",
"Italian",
"Desserts",
"Beverages"
],
"avgRating": 4.1,
"parentId": "4961",
"avgRatingString": "4.1",
"totalRatingsString": "5.7K+",
"sla": {
"deliveryTime": 24,
"lastMileTravel": 3,
"serviceability": "SERVICEABLE",
"slaString": "20-25 mins",
"lastMileTravelString": "3.0 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2025-06-28 23:59:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "Rxawards/_CATEGORY-Pizza.png",
"description": "Delivery!"
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"imageBased": {
"badgeObject": [
{
"attributes": {
"description": "Delivery!",
"imageId": "Rxawards/_CATEGORY-Pizza.png"
}
}
]
},
"textBased": {},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "ITEMS",
"subHeader": "AT ₹99"
},
"loyaltyDiscoverPresentationInfo": {
"logoCtx": {
"text": "BENEFITS",
"logo": "v1634558776/swiggy_one/OneLogo_3x.png"
},
"freedelMessage": "FREE DELIVERY"
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "--"
}
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
},
"analytics": {
"context": "seo-data-a9f26933-9bcf-4793-b4d7-de4dbca22dae"
},
"cta": {
"link": "https://www.swiggy.com/city/kanpur/la-pinoz-pizza-e-block-kidwai-nagar-rest418308",
"type": "WEBLINK"
}
},
{
"info": {
"id": "271047",
"name": "Kwality Walls Ice Cream and More",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2024/6/13/3c643624-5dd2-4bc4-814c-7ae12f237bda_271047.JPG",
"locality": "Shastri Nagar",
"areaName": "Vijay Nagar",
"costForTwo": "₹100 for two",
"cuisines": [
"Desserts",
"Ice Cream",
"Ice Cream Cakes"
],
"avgRating": 4.7,
"veg": true,
"parentId": "582",
"avgRatingString": "4.7",
"totalRatingsString": "4.5K+",
"sla": {
"deliveryTime": 26,
"lastMileTravel": 2.8,
"serviceability": "SERVICEABLE",
"slaString": "25-30 mins",
"lastMileTravelString": "2.8 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2025-06-28 23:59:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "bolt/big%20rx%20listing%2015%20mins%20.png",
"description": "bolt!"
},
{
"imageId": "Rxawards/_CATEGORY-Ice-creams.png",
"description": "Delivery!"
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"imageBased": {
"badgeObject": [
{
"attributes": {
"description": "bolt!",
"imageId": "bolt/big%20rx%20listing%2015%20mins%20.png"
}
},
{
"attributes": {
"description": "Delivery!",
"imageId": "Rxawards/_CATEGORY-Ice-creams.png"
}
}
]
},
"textBased": {},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "50% OFF",
"subHeader": "UPTO ₹100"
},
"loyaltyDiscoverPresentationInfo": {
"logoCtx": {
"text": "BENEFITS",
"logo": "v1634558776/swiggy_one/OneLogo_3x.png"
},
"freedelMessage": "FREE DELIVERY"
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "--"
}
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
},
"analytics": {
"context": "seo-data-a9f26933-9bcf-4793-b4d7-de4dbca22dae"
},
"cta": {
"link": "https://www.swiggy.com/city/kanpur/kwality-walls-ice-cream-and-more-shastri-nagar-vijay-nagar-rest271047",
"type": "WEBLINK"
}
},
{
"info": {
"id": "316297",
"name": "NIC Ice Creams",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2024/11/22/4b7c2d87-c437-4b67-ac92-961eae437c52_316297.jpg",
"locality": "R K Nagar",
"areaName": "Darshan Purwa",
"costForTwo": "₹120 for two",
"cuisines": [
"Ice Cream",
"Desserts"
],
"avgRating": 4.7,
"veg": true,
"parentId": "6249",
"avgRatingString": "4.7",
"totalRatingsString": "7.4K+",
"sla": {
"deliveryTime": 24,
"lastMileTravel": 3,
"serviceability": "SERVICEABLE",
"slaString": "20-25 mins",
"lastMileTravelString": "3.0 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2025-06-28 23:59:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "Ratnesh_Badges/Rx_Awards_2025/Icecream.png",
"description": "Delivery!"
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"imageBased": {
"badgeObject": [
{
"attributes": {
"description": "Delivery!",
"imageId": "Ratnesh_Badges/Rx_Awards_2025/Icecream.png"
}
}
]
},
"textBased": {},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "ITEMS",
"subHeader": "AT ₹179"
},
"loyaltyDiscoverPresentationInfo": {
"logoCtx": {
"text": "BENEFITS",
"logo": "v1634558776/swiggy_one/OneLogo_3x.png"
},
"freedelMessage": "FREE DELIVERY"
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "--"
}
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
},
"analytics": {
"context": "seo-data-a9f26933-9bcf-4793-b4d7-de4dbca22dae"
},
"cta": {
"link": "https://www.swiggy.com/city/kanpur/nic-ice-creams-r-k-nagar-darshan-purwa-rest316297",
"type": "WEBLINK"
}
},
{
"info": {
"id": "332521",
"name": "Bikanervala",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2024/12/20/02954234-8ebf-427d-b2e9-89053456f390_332521.jpg",
"locality": "Pandu Nagar",
"areaName": "Kakadeo",
"costForTwo": "₹350 for two",
"cuisines": [
"North Indian",
"Snacks",
"Sweets",
"Chinese",
"Pizzas",
"South Indian"
],
"avgRating": 4.3,
"veg": true,
"parentId": "45936",
"avgRatingString": "4.3",
"totalRatingsString": "14K+",
"sla": {
"deliveryTime": 27,
"lastMileTravel": 4.3,
"serviceability": "SERVICEABLE",
"slaString": "25-30 mins",
"lastMileTravelString": "4.3 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2025-06-29 05:00:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "Rxawards/_CATEGORY-Snacks.png",
"description": "Delivery!"
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"imageBased": {
"badgeObject": [
{
"attributes": {
"description": "Delivery!",
"imageId": "Rxawards/_CATEGORY-Snacks.png"
}
}
]
},
"textBased": {},
"textExtendedBadges": {}
}
},
"loyaltyDiscoverPresentationInfo": {
"logoCtx": {
"text": "BENEFITS",
"logo": "v1634558776/swiggy_one/OneLogo_3x.png"
},
"freedelMessage": "FREE DELIVERY"
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "--"
}
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
},
"analytics": {
"context": "seo-data-a9f26933-9bcf-4793-b4d7-de4dbca22dae"
},
"cta": {
"link": "https://www.swiggy.com/city/kanpur/bikanervala-pandu-nagar-kakadeo-rest332521",
"type": "WEBLINK"
}
},
{
"info": {
"id": "253763",
"name": "McDonald's",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/1/9/d934aa26-b6e9-42cb-87d5-4f68094ec7c9_253763.JPG",
"locality": "Shukla Ganj",
"areaName": "Tilak Nagar",
"costForTwo": "₹400 for two",
"cuisines": [
"American"
],
"avgRating": 4.4,
"parentId": "630",
"avgRatingString": "4.4",
"totalRatingsString": "14K+",
"sla": {
"deliveryTime": 37,
"lastMileTravel": 6.9,
"serviceability": "SERVICEABLE",
"slaString": "35-40 mins",
"lastMileTravelString": "6.9 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2025-06-29 03:00:00",
"opened": true
},
"badges": {},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"imageBased": {},
"textBased": {},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "65% OFF",
"subHeader": "UPTO ₹125",
"headerTypeV2": 12
},
"loyaltyDiscoverPresentationInfo": {
"logoCtx": {
"text": "BENEFITS",
"logo": "v1634558776/swiggy_one/OneLogo_3x.png"
},
"freedelMessage": "FREE DELIVERY"
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "4.2",
"ratingCount": "2.7K+"
},
"source": "GOOGLE",
"sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
},
"analytics": {
"context": "seo-data-a9f26933-9bcf-4793-b4d7-de4dbca22dae"
},
"cta": {
"link": "https://www.swiggy.com/city/kanpur/mcdonalds-shukla-ganj-tilak-nagar-rest253763",
"type": "WEBLINK"
}
},
{
"info": {
"id": "144738",
"name": "Shukla Bhojnalay",
"cloudinaryImageId": "2f8f74df112ef6cd9078dfe40bc1f3e2",
"locality": "Bara",
"areaName": "Barra",
"costForTwo": "₹100 for two",
"cuisines": [
"Thalis",
"South Indian",
"Chinese",
"Desserts",
"Punjabi"
],
"avgRating": 4.3,
"veg": true,
"parentId": "13488",
"avgRatingString": "4.3",
"totalRatingsString": "43K+",
"sla": {
"deliveryTime": 24,
"lastMileTravel": 2.5,
"serviceability": "SERVICEABLE",
"slaString": "20-25 mins",
"lastMileTravelString": "2.5 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2025-06-28 23:59:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "bolt/big%20rx%20listing%2015%20mins%20.png",
"description": "bolt!"
},
{
"imageId": "v1695133679/badges/Pure_Veg111.png",
"description": "pureveg"
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"imageBased": {
"badgeObject": [
{
"attributes": {
"description": "bolt!",
"imageId": "bolt/big%20rx%20listing%2015%20mins%20.png"
}
},
{
"attributes": {
"description": "pureveg",
"imageId": "v1695133679/badges/Pure_Veg111.png"
}
}
]
},
"textBased": {},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "₹125 OFF",
"subHeader": "ABOVE ₹199",
"discountTag": "FLAT DEAL"
},
"loyaltyDiscoverPresentationInfo": {
"logoCtx": {
"text": "BENEFITS",
"logo": "v1634558776/swiggy_one/OneLogo_3x.png"
},
"freedelMessage": "FREE DELIVERY"
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "3.8",
"ratingCount": "1.7K+"
},
"source": "GOOGLE",
"sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
},
"analytics": {
"context": "seo-data-a9f26933-9bcf-4793-b4d7-de4dbca22dae"
},
"cta": {
"link": "https://www.swiggy.com/city/kanpur/shukla-bhojnalay-bara-barra-rest144738",
"type": "WEBLINK"
}
},
{
"info": {
"id": "655588",
"name": "Subway",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/12/40b0a14d-e6f6-4254-badc-d057cb3edac2_655588.jpg",
"locality": "Rave Moti Mall",
"areaName": "Gutaiya",
"costForTwo": "₹350 for two",
"cuisines": [
"sandwich",
"Salads",
"wrap",
"Healthy Food"
],
"avgRating": 4.1,
"parentId": "2",
"avgRatingString": "4.1",
"totalRatingsString": "1.9K+",
"sla": {
"deliveryTime": 28,
"lastMileTravel": 4.8,
"serviceability": "SERVICEABLE",
"slaString": "25-30 mins",
"lastMileTravelString": "4.8 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2025-06-29 04:00:00",
"opened": true
},
"badges": {},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"imageBased": {},
"textBased": {},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "40% OFF",
"subHeader": "UPTO ₹80"
},
"loyaltyDiscoverPresentationInfo": {
"logoCtx": {
"text": "BENEFITS",
"logo": "v1634558776/swiggy_one/OneLogo_3x.png"
},
"freedelMessage": "FREE DELIVERY"
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "--"
}
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
},
"analytics": {
"context": "seo-data-a9f26933-9bcf-4793-b4d7-de4dbca22dae"
},
"cta": {
"link": "https://www.swiggy.com/city/kanpur/subway-rave-moti-mall-gutaiya-rest655588",
"type": "WEBLINK"
}
},
{
"info": {
"id": "216056",
"name": "Mithas",
"cloudinaryImageId": "d9f30a479c2f2fe86049b4f2e91cc92e",
"locality": "Kidwai Nagar",
"areaName": "Kidwai Nagar",
"costForTwo": "₹250 for two",
"cuisines": [
"Sweets",
"Snacks",
"Beverages",
"South Indian",
"Chaat"
],
"avgRating": 4.6,
"veg": true,
"parentId": "7558",
"avgRatingString": "4.6",
"totalRatingsString": "7.5K+",
"sla": {
"deliveryTime": 22,
"lastMileTravel": 2.8,
"serviceability": "SERVICEABLE",
"slaString": "20-25 mins",
"lastMileTravelString": "2.8 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2025-06-28 22:30:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "bolt/big%20rx%20listing%2015%20mins%20.png",
"description": "bolt!"
},
{
"imageId": "Rxawards/_CATEGORY-Mithai.png",
"description": "Delivery!"
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"imageBased": {
"badgeObject": [
{
"attributes": {
"description": "bolt!",
"imageId": "bolt/big%20rx%20listing%2015%20mins%20.png"
}
},
{
"attributes": {
"description": "Delivery!",
"imageId": "Rxawards/_CATEGORY-Mithai.png"
}
}
]
},
"textBased": {},
"textExtendedBadges": {}
}
},
"loyaltyDiscoverPresentationInfo": {
"logoCtx": {
"text": "BENEFITS",
"logo": "v1634558776/swiggy_one/OneLogo_3x.png"
},
"freedelMessage": "FREE DELIVERY"
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "4.2",
"ratingCount": "4.1K+"
},
"source": "GOOGLE",
"sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
},
"analytics": {
"context": "seo-data-a9f26933-9bcf-4793-b4d7-de4dbca22dae"
},
"cta": {
"link": "https://www.swiggy.com/city/kanpur/mithas-kidwai-nagar-rest216056",
"type": "WEBLINK"
}
},
{
"info": {
"id": "580615",
"name": "GetAWay-Ice Creams & Desserts",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/3/12/8d369311-823a-4b80-b0fb-ba9487ea7874_580615 (2).jpg",
"locality": "Fazalganj",
"areaName": "Shastri Nagar",
"costForTwo": "₹200 for two",
"cuisines": [
"Ice Cream",
"Desserts",
"Healthy Food"
],
"avgRating": 4.6,
"veg": true,
"parentId": "354819",
"avgRatingString": "4.6",
"totalRatingsString": "317",
"sla": {
"deliveryTime": 15,
"lastMileTravel": 2.1,
"serviceability": "SERVICEABLE",
"slaString": "15-20 mins",
"lastMileTravelString": "2.1 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2025-06-28 23:59:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "bolt/big%20rx%20listing%2015%20mins%20.png",
"description": "bolt!"
}
],
"textExtendedBadges": [
{
"iconId": "Ratnesh_Badges/test2.png",
"shortDescription": "Perfect ice cream delivery",
"fontColor": "#7E808C"
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"imageBased": {
"badgeObject": [
{
"attributes": {
"description": "bolt!",
"imageId": "bolt/big%20rx%20listing%2015%20mins%20.png"
}
}
]
},
"textBased": {},
"textExtendedBadges": {
"badgeObject": [
{
"attributes": {
"description": "",
"fontColor": "#7E808C",
"iconId": "Ratnesh_Badges/test2.png",
"shortDescription": "Perfect ice cream delivery"
}
}
]
}
}
},
"aggregatedDiscountInfoV3": {
"header": "65% OFF",
"subHeader": "UPTO ₹125",
"headerTypeV2": 12
},
"loyaltyDiscoverPresentationInfo": {
"logoCtx": {
"text": "BENEFITS",
"logo": "v1634558776/swiggy_one/OneLogo_3x.png"
},
"freedelMessage": "FREE DELIVERY"
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "--"
}
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
},
"analytics": {
"context": "seo-data-a9f26933-9bcf-4793-b4d7-de4dbca22dae"
},
"cta": {
"link": "https://www.swiggy.com/city/kanpur/getaway-ice-creams-and-desserts-fazalganj-shastri-nagar-rest580615",
"type": "WEBLINK"
}
},
{
"info": {
"id": "737537",
"name": "FNP Cakes By Ferns N Petals",
"cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/24/11ce7766-2a1b-4235-90d0-933f8c569c3b_737537.JPG",
"locality": "RK Nagar",
"areaName": "Kaushalpuri",
"costForTwo": "₹499 for two",
"cuisines": [
"Desserts",
"Bakery",
"Sweets",
"Ice Cream",
"Beverages",
"North Indian",
"Chinese"
],
"avgRating": 4.4,
"veg": true,
"parentId": "339638",
"avgRatingString": "4.4",
"totalRatingsString": "807",
"sla": {
"deliveryTime": 21,
"lastMileTravel": 2.9,
"serviceability": "SERVICEABLE",
"slaString": "20-25 mins",
"lastMileTravelString": "2.9 km",
"iconType": "ICON_TYPE_EMPTY"
},
"availability": {
"nextCloseTime": "2025-06-28 23:59:00",
"opened": true
},
"badges": {
"imageBadges": [
{
"imageId": "bolt/big%20rx%20listing%2015%20mins%20.png",
"description": "bolt!"
},
{
"imageId": "v1695133679/badges/Pure_Veg111.png",
"description": "pureveg"
}
]
},
"isOpen": true,
"type": "F",
"badgesV2": {
"entityBadges": {
"imageBased": {
"badgeObject": [
{
"attributes": {
"description": "bolt!",
"imageId": "bolt/big%20rx%20listing%2015%20mins%20.png"
}
},
{
"attributes": {
"description": "pureveg",
"imageId": "v1695133679/badges/Pure_Veg111.png"
}
}
]
},
"textBased": {},
"textExtendedBadges": {}
}
},
"aggregatedDiscountInfoV3": {
"header": "50% OFF",
"subHeader": "UPTO ₹100"
},
"loyaltyDiscoverPresentationInfo": {
"logoCtx": {
"text": "BENEFITS",
"logo": "v1634558776/swiggy_one/OneLogo_3x.png"
},
"freedelMessage": "FREE DELIVERY"
},
"differentiatedUi": {
"displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
"differentiatedUiMediaDetails": {
"lottie": {},
"video": {}
}
},
"reviewsSummary": {},
"displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
"restaurantOfferPresentationInfo": {},
"externalRatings": {
"aggregatedRating": {
"rating": "--"
}
},
"ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
},
"analytics": {
"context": "seo-data-a9f26933-9bcf-4793-b4d7-de4dbca22dae"
},
"cta": {
"link": "https://www.swiggy.com/city/kanpur/fnp-cakes-by-ferns-n-petals-rk-nagar-kaushalpuri-rest737537",
"type": "WEBLINK"
}
}
]

const RestrauntCard=({name,cuisines,avgRatingString,sla,cloudinaryImageId})=>{
    return (
        <div className="card">
            <img src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/"+cloudinaryImageId} alt="Restaurant" />
            <h2>{name}</h2>
            <div className='line-gap'>
            <p>Cuisines: {cuisines.join(", ")}</p>
            <p>Rating: <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzB07WfU21-n4QUvkZX65kyawL907YNuJX0g&s" className='star-img' />{avgRatingString} </p>
            <p>Delivery Time: {sla.slaString}</p>
            </div>
        </div>
    );
}

//props - properties
const BodyComponent = () => {
    return (
        <div className='list'>
            {resturantList.map((resturant)=>{
                return <RestrauntCard {...resturant.info} key={resturant.info.id}/>
            })}
        </div>
    );
};

const FooterComponent = () => {
    return (
        <footer>
            <p>&copy; 2025 All rights reserved.</p>
        </footer>
    );
};

const AppLayout = () => {
    return (
        <>
            <HeaderComponent />
            <BodyComponent />
            <FooterComponent />
        </>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AppLayout />);