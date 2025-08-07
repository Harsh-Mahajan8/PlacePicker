import logo from "../assets/logo.png";
export default function Header() {
  return (
    <div className="header text-center">
      <img src={logo} alt="" className="w-16 h-16 my-3 mx-auto"/>
      <h1 className="text-cyan-50 uppercase text-4xl font-bold font-serif tracking-[0.2em] my-2">
        PlacePicker
      </h1>
      <p >Create your personal collection of places would  <br /> like to visit or have visited</p>
    </div>
  );
}
