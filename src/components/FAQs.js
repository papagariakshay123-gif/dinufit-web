import '../assests/faq.css';

const faqs = [
{
    title: "Is DiNuFit beginner friendly?",
    answer: "yes",
    description: <ul>
                        <li>Yes. Every plan is adjusted to your current level.</li>
                </ul>
},

{
    title: "Do you promote extreme dieting?",
    answer: "no",
    description: <ul>
                        <li>No. We focus on balance and long-term sustainability.</li>
                </ul>
},
];

function FAQs() {
    return (
    <section id="faqs">
        <div className="faq-container">
            <h1 className="faq-title">Frequently Asked Questions</h1>
            <div className="faq-grid">
                <h1 className="faq-grid-title">Simple, structured support designed for long-term health.</h1>
                {faqs.map((faq, index) => (
                <div key={index} className={`faq-card ${faq.answer}`}>
                    <h2>{faq.title}</h2>
                    <p>{faq.description}</p>
                </div>
                ))}
            </div>
        </div>
    </section>
    );
};

export default FAQs;



// const faqs = [
// {
//     title: "Is DiNuFit beginner friendly?",
//     description: <ul>
//                         <li>Yes. Every plan is adjusted to your current level.</li>
//                 </ul>
// },

// {
//     title: "Do you promote extreme dieting?",
//     description: <ul>
//                         <li>No. We focus on balance and long-term sustainability.</li>
//                 </ul>
// },




// ];




// function FAQs() {
//     return (
//     <section id="faqs">
//         <div className="faq-container">
//             <h1 className="faq-title">Frequently Asked Questions</h1>
//             <div className="faq-grid">
//                 <h1 className="faq-grid-title">Simple, structured support designed for long-term health.</h1>
//                 {faqs.map((faq, index) => (
//                 <div key={index} className="skills-card">
//                     <h2>{faq.title}</h2>
//                     <p>{faq.description}</p>
//                 </div>
//                 ))}
//             </div>



//         </div>
//     </section>
//     );
// };




// export default FAQs;