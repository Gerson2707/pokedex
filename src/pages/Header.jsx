import './styles/Header.css'

const Header = () => {
  return (
    <div>
      <header className="rectangule-red">
        <div className="rectangule-black"></div>
        <div className="circle"></div>
        <img className="img-pokedex" src={`${import.meta.env.BASE_URL}pokedex.png`} alt="" />
      </header>
    </div>
  );
};
export default Header;
