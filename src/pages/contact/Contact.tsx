const ContactPage: React.FC = () => {
  return (
    <>
      <section className="contact-page sectiontop form-blog social-seciton-blog my-5">
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div
              className="col-md-6 wow fadeInLeft"
              data-wow-duration="1s"
              data-wow-delay=".2s"
            >
              <div className="inner-heading ">
                <h2>Send us a Message</h2>
              </div>

              <div className="form-group">
                <input
                  value=""
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="First Name*"
                />
              </div>

              <div className="form-group">
                <input
                  value=""
                  type="text"
                  name="last-name"
                  className="form-control"
                  placeholder="Last Name"
                />
              </div>

              <div className="form-group">
                <input
                  value=""
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Email*"
                />
              </div>

              <div className="form-group">
                <input
                  value=""
                  type="text"
                  name="Subject"
                  className="form-control"
                  placeholder="Subject*"
                />
              </div>

              <div className="form-group">
                <textarea
                  className="form-control"
                  placeholder="Comment*"
                  name="Comment"
                ></textarea>
              </div>

              <div className="form-button  mt-4 ">
                <a href="#" className="primary-button d-inline-block">
                  Submit Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
