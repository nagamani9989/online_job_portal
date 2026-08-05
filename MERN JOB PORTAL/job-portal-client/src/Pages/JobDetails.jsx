import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import PageHeader from '../components/PageHeader';
import Modal from './Model';
import ResumeForm from './ResumeForm';


const JobDetails = () => {
  const { id } = useParams();
  const [job, setJob] = useState({});
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:4000/all-jobs/${id}`)
      .then(res => res.json())
      .then(data => setJob(data))
      .catch(error => console.error('Error fetching job details:', error));
  }, [id]);

  const handleApply = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleFormSubmit = async (formData) => {
    try {
      // Handle form submission logic here
      // Example: Send formData to server
      console.log('Form submitted:', formData);
      Swal.fire('Submitted!', 'Your application has been submitted!', 'success');
      handleCloseModal(); // Close modal after submission
    } catch (error) {
      console.error('Error submitting form:', error);
      Swal.fire('Error', 'There was a problem submitting your application.', 'error');
    }
  };

  return (
    <div>
      <PageHeader title={"Single Job Page"} path={'single job'} />
      <h2 className='max-w-screen-2xl container mx-auto xl:px-24 px-4'>Job Details: {id}</h2>
      <h1>{job.jobTitle}</h1>
      <button className='bg-blue px-8 py-2 text-white' onClick={handleApply}>Apply Now</button>
      <Modal show={showModal} onClose={handleCloseModal}>
        <ResumeForm onSubmit={handleFormSubmit} />
      </Modal>
    </div>
  );
};

export default JobDetails;
