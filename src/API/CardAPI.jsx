import fitforgeHome from '../assets/Fit-Forge/fitforge-home.png'
import fitforgeDetails from '../assets/Fit-Forge/fiforge-details.png'
import fitforgeGoal from '../assets/Fit-Forge/fitforge-goal.png'
import fitforgereq from '../assets/Fit-Forge/fitforge-requirements.png'
import fitforgeresult from '../assets/Fit-Forge/fitforge-results.png'
import fitforgeHomePH from '../assets/Fit-Forge/fitforge-Home.jpg'
import fitforgeDetailsPH from '../assets/Fit-Forge/fitforge-Details.jpg'
import fitforgeGoalPH from '../assets/Fit-Forge/fitforge-Goal.jpg'
import fitforgereqPH from '../assets/Fit-Forge/fitforge-Requirements.jpg'
import fitforgeresultPH from '../assets/Fit-Forge/fitforge-Results.jpg'


import AibotHome from '../assets/AIBot/AIBot-home.png'
import AIbotLogin from '../assets/AIBot/AIbot-Login.png'
import AIbotDash from '../assets/AIBot/AIbot-dashboard.png'
import AIBotHomePH from '../assets/AIBot/Aibot-Home.jpg'
import AIBotLoginPH from '../assets/AIBot/AiBot-login.jpg'
import AIBotDashPH from '../assets/AIBot/AiBot-Dashboard.jpg'

import EKartHome from '../assets/E-Kart/E-Kart-home.png'
import EKartProd from '../assets/E-Kart/E-Kart-products.png'
import EKartAbout from '../assets/E-Kart/E-Kart-about.png'
import EKartCart from '../assets/E-Kart/E-Kart-Cart.png'
import EKartLogin from '../assets/E-Kart/E-Kart-login.png'
import EKartContact from '../assets/E-Kart/E-Kart-contacts.png'
import EKartHomePH from '../assets/E-Kart/E-kart-home.jpg'
import EKartProdPH from '../assets/E-Kart/E-kart-product.jpg'
import EKartAboutPH from '../assets/E-Kart/E-kart-about.jpg'
import EKartCartPH from '../assets/E-Kart/E-kart-Cart.jpg'
import EKartLoginPH from '../assets/E-Kart/E-kart-login.jpg'
import EKartContactPH from '../assets/E-Kart/E-kart-contact.jpg' 

import WeatherApp from '../assets/Weather-app/weather-app.png'
import WeatherAppPH from '../assets/Weather-app/weather-app.jpg'

import SimonGameStart from '../assets/Simon-Game/Simon-game-Start.png'
import SimonGameOver from '../assets/Simon-Game/Simon-Game-over.png'
import SimonGameStartPH from '../assets/Simon-Game/simonGame-start.jpg'
import SimonGameOverPH from '../assets/Simon-Game/simonGame-over.jpg'

import FoodCentralHome from '../assets/Food-Central/Food-Central-Home.png'
import FoodCentralMenu from '../assets/Food-Central/Food-Central-Menu.png'
import FoodCentralAbout from '../assets/Food-Central/Food-Central-About.png'
import FoodCentralContact from '../assets/Food-Central/Food-Central-Contact.png'
import FoodCentralHomePH from '../assets/Food-Central/foodCentral-home.jpg'
import FoodCentralMenuPH from '../assets/Food-Central/foodCentral-menu.jpg'
import FoodCentralAboutPH from '../assets/Food-Central/foodCentral-about.jpg'
import FoodCentralContactPH from '../assets/Food-Central/foodCentral-contact.jpg'


import { FaReact } from 'react-icons/fa'
import { SiTailwindcss, SiOpenai, SiReactrouter, SiFirebase, SiRedux, SiHtml5, SiCss3, SiJavascript } from 'react-icons/si'

const react = <>
    <FaReact className='sm:text-2xl text-sky-500 hover:text-sky-600'/>
</>

const tailwind = <>
    <SiTailwindcss className='sm:text-2xl text-sky-500 hover:text-sky-600'/>
</>

const openai = <>
    <SiOpenai className='sm:text-2xl hover:text-gray-800'/>
</>

const reactrouter = <>
    <SiReactrouter className='sm:text-2xl text-red-500 hover:text-red-600'/>
</>

const firebase = <>
    <SiFirebase className='sm:text-2xl text-yellow-500 hover:text-yellow-600'/>
</>

const redux = <>
    <SiRedux className='sm:text-2xl text-purple-800 hover:text-purple-900'/>
</>

const html = <>
    <SiHtml5 className='sm:text-2xl text-orange-500 hover:text-orange-600'/>
</>

const css = <>
    <SiCss3 className='sm:text-2xl text-blue-600 hover:text-blue-700' />
</>

const js = <>
    <SiJavascript className='sm:text-2xl text-yellow-400 bg-black hover:text-yellow-500'/>
</>

const cardAPI = [
    {
        key: 1,
        lap_images: [fitforgeHome, fitforgeGoal, fitforgeDetails, fitforgereq, fitforgeresult],
        phn_images: [fitforgeHomePH, fitforgeGoalPH, fitforgeDetailsPH, fitforgereqPH, fitforgeresultPH],
        logos: [ react, tailwind, openai, reactrouter ],
        title: 'Fit Forge',
        about: 'Fit forge is an AI powered personalized fitness plan builder.It helps people to start their fitness journey & achieve their fitness goal. I launched this project on a website called Product Hunt and it got ranked 4th in the top products.',
        githubLink: 'https://github.com/aditya-majhi/workoutly-ai',
        link: 'https://fitforge.me/'
    },
    {
        key: 2,
        lap_images: [AibotHome, AIbotLogin, AIbotDash],
        phn_images: [AIBotHomePH, AIBotLoginPH, AIBotDashPH],
        logos: [react, tailwind, openai, firebase ],
        title: 'AI Bot',
        about: 'It is an AI powered query finder, that helps finding excel & python queries. It is a project that I build during my internship.',
        githubLink: 'https://github.com/aditya-majhi/excelbot-chatgpt',
        link: 'https://webautomation.in/'
    },
    {
        key: 3,
        lap_images: [EKartHome, EKartProd, EKartAbout, EKartCart, EKartLogin, EKartContact],
        phn_images: [EKartHomePH, EKartProdPH, EKartAboutPH, EKartCartPH, EKartLoginPH, EKartContactPH],
        logos: [react, tailwind, redux, reactrouter],
        title: 'E-Kart',
        about: 'It is an E-commerce website that allows us to buy different products. We can add items to Cart and then we can Order the products.',
        githubLink: 'https://github.com/aditya-majhi/E-com-App',
        link: 'https://aditya-majhi.github.io/E-com-App/'
    },
    {
        key: 4,
        lap_images: [WeatherApp],
        phn_images: [WeatherAppPH],
        logos: [react, tailwind],
        title: 'Weather App',
        about: 'It is an app that helps the people to know the current weather status of the location that they want to know. This App uses an API to know the current weather stats of a certain city.',
        githubLink: 'https://github.com/aditya-majhi/weather-app',
        link: 'https://aditya-majhi.github.io/weather-app/'
    },
    {
        key: 5,
        lap_images: [SimonGameStart, SimonGameOver],
        phn_images: [SimonGameStartPH, SimonGameOverPH],
        logos: [html, css, js],
        title: 'Simon Game', 
        about: "It is a Game that let us use our memory power to play this game. In this game we have to click on the highlighted button and to follow the sequence that the game created before.",
        githubLink: 'https://github.com/aditya-majhi/Simon-Game',
        link: 'https://aditya-majhi.github.io/Simon-Game/'
    },
    {
        key: 6,
        lap_images: [FoodCentralHome, FoodCentralMenu, FoodCentralAbout, FoodCentralContact],
        phn_images: [FoodCentralHomePH, FoodCentralMenuPH, FoodCentralAboutPH, FoodCentralContactPH],
        logos: [html, css],
        title: 'Food Central',
        about: 'It is a Resturant website. This was my first Website after learning HTML and CSS. It let us check the price of different food items of Food Central Resturant.',
        githubLink: 'https://github.com/aditya-majhi/Food-Central',
        link: 'https://aditya-majhi.github.io/Food-Central/'
    }
] ;

export default cardAPI ;