import React, { useState } from "react";

export default function Ex5() {
  const quotes = [
    "Có công bán sắt, có tiền mua kim",
    "Muốn đi nhanh thì đi xe máy, muốn đi xa thì đi bộ",
    "Nhặt được của rơi tạm thời đút túi",
    "99% con bạc dừng lại trước khi thắng lớn",
    "Ăn quả nhớ nhả hột ra",
    "Học không chơi đánh rơi tuổi trẻ, chơi không học vừa khỏe vừa vui",
    "Đi một ngày đàng, mệt một ngày thân",
    "Không có việc gì khó, chỉ sợ mình không có việc",
    "Trèo cao ngã đau, trèo thấp ngã cũng đau",
    "Thất bại là bà ngoại thành công",
    "Đi học cho lắm cũng về làm dâu",
    "Một con ngựa đau, cả tàu được nghỉ",
    "Biết thì thưa thốt, không biết thì… tra Google",
    "Trên con đường thành công không có dấu chân của dép lê",
  ];

  const [quote, setQuote] = useState("");
  const hanldeClick = () => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  };
  return (
    <div>
      <h1>Câu lói truyền cảm lạnh hôm nay là:</h1>
      <p>{quote}</p>
      <button onClick={hanldeClick}>Lấy câu lói mới</button>
    </div>
  );
}
