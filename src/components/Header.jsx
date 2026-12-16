import reactImage from '../assets/jsx-ui.png';


function Header({quoteOfTheDay}) {
  return  (
    <header>
      <img src={reactImage} alt="Atom"></img>
      <h1>
        Your Tasks
      </h1>
      { quoteOfTheDay ? (
        <p>
          “{quoteOfTheDay.text}”
          {quoteOfTheDay.author && ` — ${quoteOfTheDay.author}`}
        </p>
      ) :
      <p>
        Something something ...
      </p>
      }
    </header>
  );
}


export default Header;