import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import './timeline.module.css';

type TimelineItem = {
  icon: IconDefinition; // FontAwesome icon type
  title: string;
  date: string;
  description: string;
};

type TimelineProps = {
  items: TimelineItem[];
};

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <section className="py-5">
      <div className="timeline position-relative">
        {items.map((item, index) => (
          <div key={index} className="timeline-item d-flex align-items-start mb-5 position-relative">
            {/* Dashed vertical line */}
            <div className={`position-absolute ${index === items.length - 1 ? "last-line" : "timeline-line"}`}></div>

            {/* Icon */}
            <div className="timeline-icon bg-primary text-white rounded-circle d-flex align-items-center justify-content-center position-relative">
              <FontAwesomeIcon icon={item.icon}  />
            </div>

            {/* Content */}
            <div className="timeline-content ms-4">
              <h5 className="fw-bold">{item.title}</h5>
              <p className="text-muted mb-2 fw-bold">{item.date}</p>
              <p className="text-muted">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Timeline;
