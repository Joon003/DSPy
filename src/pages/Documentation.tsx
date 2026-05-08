import { Link } from "react-router-dom";
import Header from "@/components/Header";

const AboutUs = () => {
    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-300 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100">
            <Header />

            <main className="container mx-auto px-4 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-6xl font-extrabold text-blue-600 dark:text-blue-400">About Us</h1>
                    <p className="text-xl text-gray-600 dark:text-gray-300 mt-6">
                        Welcome to DSPy! We are a cutting-edge platform dedicated to revolutionizing the way you interact with AI. Our mission is to provide a rule-driven, automatically optimized system that empowers users to achieve their goals efficiently and effectively.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                    <section className="bg-white dark:bg-gray-700 p-8 rounded-lg shadow-lg hover:shadow-2xl transition-shadow">
                        <h2 className="text-3xl font-bold text-blue-500 dark:text-blue-300">Our Vision</h2>
                        <p className="text-gray-700 dark:text-gray-300 mt-4">
                            At DSPy, we envision a world where AI seamlessly integrates into everyday tasks, making life easier and more productive for everyone. We strive to create tools that are not only powerful but also intuitive and user-friendly.
                        </p>
                    </section>

                    <section className="bg-white dark:bg-gray-700 p-8 rounded-lg shadow-lg hover:shadow-2xl transition-shadow">
                        <h2 className="text-3xl font-bold text-blue-500 dark:text-blue-300">Our Mission</h2>
                        <p className="text-gray-700 dark:text-gray-300 mt-4">
                            Our mission is to bridge the gap between technology and human potential by providing innovative solutions that are accessible to all. We believe in the power of AI to transform industries and improve lives.
                        </p>
                    </section>

                    <section className="bg-white dark:bg-gray-700 p-8 rounded-lg shadow-lg hover:shadow-2xl transition-shadow">
                        <h2 className="text-3xl font-bold text-blue-500 dark:text-blue-300">What We Offer</h2>
                        <p className="text-gray-700 dark:text-gray-300 mt-4">
                            DSPy offers a range of features, including task management, chatbot integration, and advanced analytics. Our platform is designed to adapt to your needs, providing personalized solutions that drive success.
                        </p>
                    </section>

                    <section className="bg-white dark:bg-gray-700 p-8 rounded-lg shadow-lg hover:shadow-2xl transition-shadow">
                        <h2 className="text-3xl font-bold text-blue-500 dark:text-blue-300">Join Us</h2>
                        <p className="text-gray-700 dark:text-gray-300 mt-4">
                            Be a part of our journey to redefine the future of AI. Together, we can achieve great things and make a lasting impact on the world.
                        </p>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default AboutUs;