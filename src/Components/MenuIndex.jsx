
const MenuIndex = ({alphaIndex}) => {
  const alpha = [
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H",
    "I",
    "J",
    "K",
    "L",
    "M",
    "N",
    "O",
    "P",
    "Q",
    "R",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
    "Y",
    "Z",
  ];
  var num =0;
  return (
    <>
      {alpha.map((item) => {
        return (
          <div
            key={num++}
           className='alphabets'
           style={{
            width: "50px",
            height: "40px",
            backgroundColor: "white",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "black",
            margin: "0 5px 0 5px",
            cursor: "pointer",
           
          }}
            onClick={() => alphaIndex(item)}
          >
            <h6>{item}</h6>
          </div>
        );
      })}
    </>
  );
};
export default MenuIndex;
