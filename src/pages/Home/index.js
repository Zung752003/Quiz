import { Link } from "react-router-dom";
import { ListChecks, PlayCircle, BarChart } from "lucide-react";
import { FaLongArrowAltRight } from "react-icons/fa";

function Home() {
  const steps = [
    {
      title: "Chọn chủ đề",
      desc: "Lựa chọn lĩnh vực bạn muốn thử sức: JavaScript, Python, Database...",
      icon: <ListChecks className="w-8 h-8 text-blue-500" />,
    },
    {
      title: "Làm Quiz",
      desc: "Trả lời các câu hỏi lập trình từ cơ bản đến nâng cao.",
      icon: <PlayCircle className="w-8 h-8 text-green-500" />,
    },
    {
      title: "Nhận kết quả",
      desc: "Xem điểm số, học từ những câu sai và cải thiện kỹ năng.",
      icon: <BarChart className="w-8 h-8 text-purple-500" />,
    },
  ];

  const featured = [
    { title: "100 câu hỏi JavaScript Interview", link: "/topic/js" },
    { title: "Thử thách Python cơ bản", link: "/topic/python" },
    { title: "Quiz về SQL & Database", link: "/topic/db" },
  ];

  const feedbacks = [
    { user: "Alice", text: "Quiz Dev giúp mình ôn lại kiến thức cực nhanh 🚀" },
    { user: "Bob", text: "Những câu hỏi thực tế, rất hữu ích cho phỏng vấn." },
    {
      user: "Charlie",
      text: "Mình thấy học kiểu quiz này vừa vui vừa nhớ lâu 👍",
    },
  ];
  return (
    <>
      <div className="space-y-2 mt-12">
        <section className="text-center text-white py-20  rounded-2xl shadow-lg bg-gradient-to-r from-indigo-600  to-purple-600">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Học & Luyện kỹ năng lập trình qua Quiz Dev
          </h1>
          <p className="text-lg md:text-xl mb-6">
            Một cách học mới: chơi quiz, nhận feedback, và phát triển kỹ năng
          </p>
          <Link
            to="/topic"
            className="bg-white text-indigo-600 font-semibold py-3 px-6 shadow rounded-xl hover:bg-gray-200 transition"
          >
            Khám phá các chủ đề
          </Link>
        </section>
        <section className="section">
          <h1 className="title">Lộ trình Quiz</h1>
          <div className="grid-3">
            {steps.map((item, index) => (
              <div className="div-box flex-center" key={index}>
                <div>{item.icon}</div>
                <h3 className="mt-3">{item.title}</h3>
                <p className="mt-2 text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="section">
          <h1 className="title">Quiz nổi bật</h1>
          <div className="grid-3">
            {featured.map((item, index) => (
              <div className="div-box text-left" key={index}>
                <p className="text-xl font-bold">{item.title}</p>
                <Link
                  className="flex items-center mt-3 text-indigo-500 hover:text-blue-500 "
                  to={item.link}
                >
                  Làm ngay <FaLongArrowAltRight className="ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </section>
        <section className="section">
          <h1 className="title">Người dùng nói gì ?</h1>
          <div className="grid-3">
            {feedbacks.map((item, index) => (
              <div className="div-box text-center md:text-left">
                <p className="italic mb-4">"{item.text}"</p>
                <span className="text-indigo-500 font-medium hover:text-blue-500">
                  — {item.user}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export default Home;
