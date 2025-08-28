export default function CarruselFotos() {

return(
 <section className="min-h-[700px] bg-gray-100 flex justify-center items-center"
 style={{background: "linear-gradient(135deg, #909ddbff, #08297d, #7187b9ff, #0f58ef)" }}
 >
  <div className="box">
    <span style={{ "--i": 1 }}>
      <img src="/images/2024/v2/conv1.jpg" alt="" />
    </span>
    <span style={{ "--i": 2 }}>
      <img src="/images/2024/v2/conv2.jpg" alt="" />
    </span>
    <span style={{ "--i": 3 }}>
      <img src="/images/2024/v2/conv3.jpg" alt="" />
    </span>
    <span style={{ "--i": 4 }}>
      <img src="/images/2024/v2/conv4.jpg" alt="" />
    </span>
    <span style={{ "--i": 5 }}>
      <img src="/images/2024/v2/conv5.jpg" alt="" />
    </span>
  </div>
</section>



)
}