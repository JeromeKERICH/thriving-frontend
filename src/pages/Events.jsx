import React, { useEffect } from 'react'
import EventsPage from '../components/events/EventHero';
import EventsContent from '../components/events/EventContent';
import Testimonials from '../components/events/Testimonials';

const Events = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
      }
        , []);
  return (
    <div>
      <EventsPage/>
      <EventsContent/>
      <Testimonials/>
    </div>
  )
}

export default Events
