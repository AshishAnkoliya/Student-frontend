import React, { useEffect, useState } from "react";
import { axiosGet } from "../../utils/axios";
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer } from "recharts";

const ProgressChart = () => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const res = await axiosGet({ url: "/api/progress" });

      // Sort by date & group by subject
      const sorted = [...res.data].sort((a, b) => new Date(a.date) - new Date(b.date));

      const grouped = {};
      sorted.forEach((item) => {
        const dateLabel = new Date(item.date).toLocaleDateString();
        if (!grouped[dateLabel]) grouped[dateLabel] = { date: dateLabel };
        grouped[dateLabel][item.subject] = item.score;
      });

      setChartData(Object.values(grouped));
    };

    fetch();
  }, []);

  const subjects = [...new Set(chartData.flatMap(d => Object.keys(d).filter(k => k !== "date")))];

  return (
    <div className="my-5">
      <h4 className="mb-4 text-center">📈 Progress Trend by Subject</h4>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
          <XAxis dataKey="date" />
          <YAxis domain={[0, 100]} />
          <Tooltip />
          <Legend />
          {subjects.map(subject => (
            <Line
              key={subject}
              type="monotone"
              dataKey={subject}
              stroke={`#${Math.floor(Math.random()*16777215).toString(16)}`}
              strokeWidth={2}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProgressChart;
