import { RouteObject } from 'react-router-dom';
import { lazy } from 'react';
import ArticleDetail from '../pages/article-detail/page';
import Settings from '../pages/settings/page';
import MentalHealth from '../pages/mental-health/page';
import Beauty from '../pages/beauty/page';
import SexualHealth from '../pages/sexual-health/page';
import Nutrition from '../pages/nutrition/page';
import Fitness from '../pages/fitness/page';
import HomeHealth from '../pages/home-health/page';
import Spiritual from '../pages/spiritual/page';
import BodyNutrition from '../pages/body-nutrition/page';
import BeautyCategory from '../pages/beauty-category/page';
import HomeCategory from '../pages/home-category/page';
import FitnessCategory from '../pages/fitness-category/page';
import SpiritualCategory from '../pages/spiritual-category/page';
import LifestyleCategory from '../pages/lifestyle-category/page';
import Archives from '../pages/archives/page';
import NotFound from '../pages/NotFound';
import Contact from '../pages/contact/page';
import Press from '../pages/press/page';
import AllContent from '../pages/all-content/page';
import Tips from '../pages/tips/page';
import Collaborations from '../pages/collaborations/page';
import MusicPage from '../pages/music/page';

const HomePage = lazy(() => import('../pages/home/page'));
const VisualPage = lazy(() => import('../pages/visual/page'));
const SearchPage = lazy(() => import('../pages/search/page'));
const ShopPage = lazy(() => import('../pages/shop/page'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/visual',
    element: <VisualPage />,
  },
  {
    path: '/search',
    element: <SearchPage />,
  },
  {
    path: '/shop',
    element: <ShopPage />,
  },
  {
    path: '/tips',
    element: <Tips />,
  },
  {
    path: '/collaborations',
    element: <Collaborations />,
  },
  {
    path: '/music',
    element: <MusicPage />,
  },
  {
    path: '/article/:id',
    element: <ArticleDetail />,
  },
  {
    path: '/settings',
    element: <Settings />,
  },
  {
    path: '/mental-health',
    element: <MentalHealth />,
  },
  {
    path: '/beauty',
    element: <Beauty />,
  },
  {
    path: '/sexual-health',
    element: <SexualHealth />,
  },
  {
    path: '/nutrition',
    element: <Nutrition />,
  },
  {
    path: '/fitness',
    element: <Fitness />,
  },
  {
    path: '/home',
    element: <HomeHealth />,
  },
  {
    path: '/spiritual',
    element: <Spiritual />,
  },
  {
    path: '/body-nutrition',
    element: <BodyNutrition />,
  },
  {
    path: '/beauty-category',
    element: <BeautyCategory />,
  },
  {
    path: '/home-category',
    element: <HomeCategory />,
  },
  {
    path: '/fitness-category',
    element: <FitnessCategory />,
  },
  {
    path: '/spiritual-category',
    element: <SpiritualCategory />,
  },
  {
    path: '/lifestyle-category',
    element: <LifestyleCategory />,
  },
  {
    path: '/archives',
    element: <Archives />,
  },
  {
    path: '/all-content',
    element: <AllContent />,
  },
  {
    path: '/contact',
    element: <Contact />,
  },
  {
    path: '/press',
    element: <Press />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
];

export default routes;
