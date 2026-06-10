export default function TopicsSection({ course }) {
  const topics = Array.isArray(course.topicsCovered) ? course.topicsCovered : [];
  if (!topics.length) return null;

  return (
    <section className="insight-section topics-section reveal">
      <div className="section-heading compact">
        <div>
          <span className="eyebrow">Learning scope</span>
          <h2>Topics covered</h2>
        </div>
      </div>
      <div className="topic-grid">
        {topics.map((topic, index) => <span className="topic-chip" key={`${topic}-${index}`}>{topic}</span>)}
      </div>
    </section>
  );
}
