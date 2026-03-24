import emailjs from '@emailjs/browser';
import { useRef, useState } from 'react';
import '../assests/blog.css';
import '../assests/contact.css';

const Contact = () => {
    const formRef = useRef();
    const [status, setStatus] = useState('idle'); // idle | sending | success | error

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');

        emailjs.sendForm(
            'service_j8tbcl4',  //sevice id
            'template_zovj43h', //template id
            formRef.current,
            'K8hhGuj-kr0bJUPnE' //public key
        )
        .then(() => {
            setStatus('success');
            formRef.current.reset();
        })
        .catch((err) => {
    console.error('EmailJS Error:', err);  // This will show exact reason
    setStatus('error');
});
    };

    return (
        <section id="contact" className="contact">
            <h2>Contact Us</h2>
            <div className="contact-container">
                <div className="contact-info">
                    {/* <div className="footer-logo">DiNu<span>Fit</span></div> */}
                    <h3 className="contact-logo">DiNu<span>Fit</span></h3>
                    <p>Chat on WhatsApp: +44 7450160495</p>
                    <p>Email: team@dinufit.com</p>

                    <div className="hours">
                        <h3>Hours</h3>
                        <p>Monday - Friday: 9am - 8pm GMT</p>
                        <p>Saturday: 9am - 6pm GMT</p>
                        <p>Sunday: 10am - 4pm GMT</p>
                    </div>
                </div>

                <div className="contact-form">
                    <form ref={formRef} onSubmit={handleSubmit}>
                        {/*  name="" attributes are required for EmailJS to read the values */}
                        <input type="text"  name="name"    placeholder="Name"  required />
                        <input type="email" name="email"   placeholder="Email" required />
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Phone"
                            required
                            minLength={9}
                            maxLength={15}
                            pattern="[0-9]{10,15}"
                            title="Please enter a valid phone number"
                            onKeyPress={(e) => {
                                if (!/[0-9]/) e.preventDefault();
                            }}
                            onInput={(e) => {
                                e.target.value = e.target.value.replace(/[^0-9]/g, '');
                            }}
/>
                        <select name="service">
                            <option value="">Select Service</option>
                            <option value="Fat Loss">Fat Loss</option>
                            <option value="Muscle Gain">Muscle Gain</option>
                            <option value="Body Recomposition">Body Recomposition</option>
                            <option value="Improve Overall Health">Improve Overall Health</option>
                            <option value="Lifestyle Discipline">Lifestyle Discipline</option>
                            <option value="Other">Other</option>
                        </select>
                        <textarea name="message" placeholder="Message"></textarea>

                        <button type="submit" className="btn" disabled={status === 'sending'}>
                            {   status === 'sending' ? 'Sending...' :
                                status === 'success' ? '✅ Message Sent!' :
                                status === 'error'   ? '❌ Failed — Try Again' :
                                'Send Message'}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;