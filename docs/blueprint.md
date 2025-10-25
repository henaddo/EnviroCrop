# **App Name**: EnviroCrop Analyzer

## Core Features:

- Firebase Configuration: Allows users to input Firebase project ID and establish a connection to the database using the REST API. A connection status indicator will display the connection status.
- Real-time Data Fetching: Fetches sensor data from the Firebase Realtime Database using the REST API and automatically updates the dashboard when new data arrives.
- Soil Moisture Visualization: Displays a line chart visualizing soil moisture percentage over time, showing the last 100 readings.
- Temperature and Humidity Visualization: Presents a dual Y-axis line chart illustrating temperature and humidity over time, also showing the most recent 100 readings.
- Data Table Display: Shows all sensor data in a scrollable table, with columns for datetime, temperature, humidity, soil_moisture_percent, and soil_moisture_raw, and the most recent readings appear at the top.
- CSV Export: Enables users to export all sensor data to a CSV file, including headers for each data column. Filename is sensor_data_YYYYMMDD_HHMMSS.csv.
- Date Range Filtering: Filters displayed data based on a user-selected date range.
- Data Printing: Enables users to print the displayed sensor data.
- Threshold Alerting: Updates card colors when sensor data surpasses predefined normal thresholds, indicating potential issues.

## Style Guidelines:

- Primary color: Forest green (#228B22) for a natural and calming feel, evoking vegetation and growth.
- Background color: Light beige (#F5F5DC) for a soft, earthy tone that complements the green and creates a clean interface.
- Accent color: Earthy brown (#A0522D) to highlight interactive elements and data points, providing a grounded and real-world aesthetic.
- Body and headline font: 'Roboto', a modern sans-serif font known for its versatility and readability, ensuring data is easily legible.
- Use advanced and clean line icons to represent data types and interactive elements, providing a sophisticated and minimalist look.
- Employ a card-based layout with CSS Grid/Flexbox for a responsive design, mirroring a real-world dashboard interface.
- Utilize advanced animations and transitions to enhance the user experience, particularly when data updates and thresholds are exceeded, providing a polished and informative feel.