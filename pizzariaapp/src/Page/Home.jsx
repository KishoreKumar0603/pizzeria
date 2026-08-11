import Ingredients from "../assets/images/Ingredients.jpg";
import Chef from "../assets/images/Chef.jpg";
import Timer from "../assets/images/Timer.jpg";
import { setTitle } from "../utils/helpers";
const Home = () => {
  setTitle("Home");
  return (
    <>
      <section className="h-[40vh] flex justify-center  flex-col">
        <h1 className="text-center text-5xl mb-4">Our story</h1>
        <p className="mb-2 text-gray-700">
          We believe in good. We launched Fresh Pan Pizza Best Excuse Awards on
          our Facebook fan page. Fans were given situations where they had to
          come up with wacky and fun excuses. The person with the best excuse
          won the Best Excuse Badge and won Pizzeria's vouchers. Their
          enthusiastic response proved that Pizzeria's Fresh Pan Pizza is the
          Tastiest Pan Pizza. Ever!
        </p>

        <p className="mb-2 text-gray-700">
          Ever since we launched the Tastiest Pan Pizza, ever, people have not
          been able to resist the softest, cheesiest, crunchiest, butteriest
          Domino's Fresh Pan Pizza. They have been leaving the stage in the
          middle of a performance and even finding excuses to be disqualified in
          a football match.
        </p>

        <p className="mb-4 text-gray-700">
          We launched Fresh Pan Pizza Best Excuse Awards on our Facebook fan
          page. Fans were given situations where they had to come up with wacky
          and fun excuses. The person with the best excuse won the Best Excuse
          Badge and won Domino's vouchers. Their enthusiastic response proved
          that Pizzeria's Fresh Pan Pizza is the Tastiest Pan Pizza. Ever!
        </p>
      </section>
      <section
        className="h-[40vh] flex items-center justify-center 
      "
      >
        <div className="image-container h-full w-1/2">
          <img
            src={Ingredients}
            alt="Ingredients.jpg"
            className="h-full w-2/3"
          />
        </div>
        <div className="content w-1/2">
          <h1 className="mb-9 text-4xl">Ingredients</h1>
          <p className="text-gray-700">
            We're ruthless about goodness. We have no qualms about tearing up a
            day-old lettuce leaf (straight from the farm), or steaming a baby
            (carrot). Cut. Cut. Chop. Chop. Steam. Steam. Stir Stir. While
            they're still young and fresh - that's our motto. It makes the
            kitchen a better place.
          </p>
        </div>
      </section>
      <section
        className="h-[40vh] flex items-center justify-center 
      "
      >
        <div className="content w-1/2">
          <h1 className="mb-9 text-4xl">Our Chefs</h1>
          <p className="text-gray-700">
            They make sauces sing and salads dance. They create magic with
            skill, knowledge, passion, and stirring spoons (among other things).
            They make goodness so good, it doesn't know what to do with itself.
            We do though. We send it to you.
          </p>
        </div>
        <div className="image-container h-full w-1/2">
          <img src={Chef} alt="vegetables.jpg" className="h-full w-2/3" />
        </div>
      </section>
      <section
        className="h-[40vh] flex items-center justify-center 
      "
      >
        <div className="image-container h-full w-1/2">
          <img src={Timer} alt="vegetables.jpg" className="h-full w-full" />
        </div>
        <div className="content w-1/2">
          <h1 className="mb-3 text-4xl ml-2">45 min delivery</h1>
        </div>
      </section>
    </>
  );
};

export default Home;
