# **App Name**: Sentinel Predict

## Core Features:

- Secure User & Admin Access: Enables user registration, login, and logout using Firebase Authentication. User profiles (name, email, role) are stored in Firestore to manage role-based access for standard users and administrators.
- Accident Parameter Input Form: A user-friendly form where users input various accident details including area type, cause, road feature, road condition, weather condition, and vehicle responsible to prepare for severity prediction.
- AI-Powered Severity Prediction Tool: Utilizes a backend Cloud Function (Flask/Python) ML tool to process user inputs and predict accident severity (Minor, Moderate, Severe). Initially uses mock logic for demonstration purposes.
- Personal Prediction History: Allows logged-in users to view a list of all their past accident severity predictions, including the input parameters and predicted outcome, securely retrieved from a Firestore collection.
- Admin Overview Dashboard: Provides administrators with a high-level view of application metrics, including total registered users and the total number of predictions made, fetched directly from Firestore.
- Admin User & Prediction Management: Empowers administrators to view all registered user accounts and all submitted accident predictions, offering options to delete specific users or prediction records from Firestore.

## Style Guidelines:

- The visual design uses a light color scheme to convey clarity and professionalism, suited for data-driven applications. The primary color is a dependable blue, `#2E7EDF`, chosen for its association with trust and stability in professional contexts. The background uses a heavily desaturated variant of this blue, `#F1F5F8`, ensuring a clean and unobtrusive canvas. A vibrant aqua, `#2ACCCC`, serves as an accent, providing a modern touch and enhancing interactive elements.
- The primary font for both headlines and body text is 'Inter', a clean and modern sans-serif. Its objective and highly readable nature makes it ideal for presenting critical data and maintaining a professional appearance across the application.
- Utilize modern, clean, and professional line-art style icons. Icons should be clear and intuitive, supporting quick comprehension of data points and navigation, consistent with a data-analytics interface.
- The application features card-based dashboards for clear organization and presentation of information. A responsive design approach ensures optimal viewing and interaction across desktop and mobile devices. A distinct sidebar navigation is implemented for the Admin module to enhance usability for administrative tasks.
- Subtle and functional animations should be used to provide visual feedback and enhance user experience, such as smooth transitions between views or interactive element states, without causing distraction.