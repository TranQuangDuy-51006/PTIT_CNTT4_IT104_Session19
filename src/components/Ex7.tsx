import { useRef } from "react";

export default function Ex7() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = () => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ textAlign: "center" }}>
      <button onClick={handleScroll} className="scroll-btn">
        Đi tới phần nội dung
      </button>

      <div style={{ height: "150vh", paddingTop: "100px" }}>MoshiMoshi</div>

      <div ref={sectionRef}>Đây là phần mục tiêu</div>
    </div>
  );
}
