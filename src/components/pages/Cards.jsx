import React from 'react'
import CardItem from './CardItem'
import './Cards.css'
import Darkside from '../../images/darkside-pie.jpg'
import Rage from '../../images/rage-pie.jpg'
import ZZ from '../../images/zz-pie.jpg'
import Mooter from '../../images/mooterhead-pie.jpg'
import Fetallica from '../../images/fetallica.jpg'
import Pollo from '../../images/stay-or-pollo.jpg'

function Cards() {
  return (
    <div className='cards'>
        <h1>Top of The Pies. Check out these Pie Chart Toppers</h1>
        <div className="cards__container">
            <div className="cards__wrapper">
                <ul className="cards__items">
                    <CardItem
                    src={Darkside}
                    text="Scrumptious Sausageman Sausage combined with mature cheddar cheese in mouth-watering cider and mustard sauce."
                    label="Hot Pie"
                    // path="/services"
                    />
                      <CardItem
                    src={Fetallica}
                    text="Creamy feta cheese and seasonal spinach blended together with crunchy cashews and potato."
                    label="Hot Pie"
                    // path="/services"
                    />
                       </ul>
                    <ul className="cards__items">
                      <CardItem
                    src={Pollo}
                    text="Mexican style pulled chicken. Sweet and spicy, sticky delicious. Made with succulent chicken breast, tomato, pepper and aromatic herbs and spices"
                    label="Hot Pie"
                    // path="/services"
                    />
                      <CardItem
                    src={Mooter}
                    text="Tender beef cooked in local ale, combined with crumbly blue stilton cheese."
                    label="Hot Pie"
                    // path="/services"
                    />
                     <CardItem
                    src={Rage}
                    text="Seasonal root vegetables, sweet red peppers, creamy goats cheese and a small kick of homemade hot sauce."
                    label="Hot Pie"
                    // path="/services"
                    />
                     <CardItem
                    src={ZZ}
                    text="Succulent chicken and hearty chorizo in a creamy sauce and just the right amount of spice."
                    label="Hot Pie"
                    // path="/services"
                    />
                </ul>
            </div>
        </div>
    </div>
  )
}

export default Cards