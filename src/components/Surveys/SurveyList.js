import React, { useEffect, useState } from "react";
import { axiosGet, axiosDelete } from "../../utils/axios";
import SurveyModal from "./SurveyModal";

const SurveyList = () => {
  const [surveys, setSurveys] = useState([]);
  const [selectedSurvey, setSelectedSurvey] = useState(null);

  const fetchSurveys = async () => {
    const res = await axiosGet({ url: "/api/surveys" });
    setSurveys(res.data);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this survey?")) {
      await axiosDelete({ url: `/api/surveys/${id}` });
      fetchSurveys();
    }
  };

  useEffect(() => {
    fetchSurveys();
  }, []);

  return (
    <div className="container my-5">
      <h2>📋 Surveys</h2>
      {surveys.map((survey) => (
        <div key={survey._id} className="card my-4 shadow">
          <div className="card-body">
            <h4>{survey.title}</h4>

            {survey.questions.map((q, idx) => (
              <div key={idx} className="my-3">
                <strong>{q.questionText}</strong>
                <ul className="list-group mt-1">
                  {q.options.map((opt, i) => (
                    <li className="list-group-item d-flex justify-content-between" key={i}>
                      <span>{opt}</span>
                      <span className="badge bg-secondary">{q.stats?.[opt] || 0}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="mt-3 d-flex gap-2">
              <button
                onClick={() => setSelectedSurvey(survey)}
                className="btn btn-primary"
              >
                Answer
              </button>
              <button onClick={() => handleDelete(survey._id)} className="btn btn-danger">
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}

      {selectedSurvey && (
        <SurveyModal
          survey={selectedSurvey}
          onClose={() => setSelectedSurvey(null)}
          onSubmitted={fetchSurveys}
        />
      )}
    </div>
  );
};

export default SurveyList;
