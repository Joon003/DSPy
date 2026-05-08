# DSPy - Beyond Prompting

DSPy is a cutting-edge platform designed to revolutionize the way users interact with AI. It provides a rule-driven, automatically optimized system that empowers users to achieve their goals efficiently and effectively.

## Features

- **Task Management**: Create, manage, and track tasks with ease.
- **Chatbot Integration**: A conversational AI assistant to guide users through task creation.
- **Advanced Analytics**: Gain insights and optimize your workflows with built-in analytics.
- **Light/Dark Mode**: Toggle between light and dark themes for a personalized experience.

## Pages

### Dashboard
The main landing page where users can get an overview of the platform and its features.

### Tasks
Manage your task history and details. View, edit, or delete tasks as needed.

### Chatbot
A conversational AI assistant to help users create tasks by guiding them through a step-by-step process.

### About Us
Learn more about DSPy, our vision, mission, and the features we offer. The page is designed to be visually appealing and responsive for both light and dark modes.

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd DSPy
   ```

3. Set up the backend:
   - Create a virtual environment:
     ```bash
     python -m venv venv
     ```
   - Activate the virtual environment:
     - On Windows:
       ```bash
       .\venv\Scripts\activate
       ```
     - On macOS/Linux:
       ```bash
       source venv/bin/activate
       ```
   - Install dependencies:
     ```bash
     pip install -r dspy/requirements.txt
     ```
   - Run the backend server:
     ```bash
     python -m uvicorn dspy.main:app --reload --port 8000
     ```

4. Set up the frontend:
   - Install dependencies:
     ```bash
     npm install
     ```
   - Start the development server:
     ```bash
     npm start
     ```

## Technologies Used

- **Frontend**: React, TypeScript, Tailwind CSS, Vite
- **Backend**: FastAPI, Python
- **State Management**: React Context API
- **Routing**: React Router
- **Styling**: Tailwind CSS

## Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository.
2. Create a new branch for your feature or bug fix.
3. Commit your changes.
4. Push your branch and create a pull request.

## License

This project is licensed under the MIT License. See the LICENSE file for details.

---

Thank you for using DSPy! If you have any questions or feedback, feel free to reach out.
