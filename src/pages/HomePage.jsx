import { useState } from 'react';
import HeroSection from '../components/home/HeroSection';
import WelcomeSection from '../components/home/WelcomeSection';
import PopularDishes from '../components/home/PopularDishes';
import SpecialitiesSection from '../components/home/SpecialitiesSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import ReservationCTA from '../components/home/ReservationCTA';
import DishDetailModal from '../components/menu/DishDetailModal';
import { useData } from '../context/DataContext';
import './HomePage.css';

export default function HomePage() {
  const { menuItems } = useData();
  const [selectedDish, setSelectedDish] = useState(null);

  return (
    <>
      <HeroSection />
      <WelcomeSection />
      <PopularDishes dishes={menuItems} onSelectDish={setSelectedDish} />
      <SpecialitiesSection />
      <TestimonialsSection />
      <ReservationCTA />
      <DishDetailModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </>
  );
}
