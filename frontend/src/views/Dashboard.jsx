import { motion } from 'framer-motion';
import ComplaintForm from '../components/complaints/ComplaintForm';
import ComplaintsList from '../components/complaints/ComplaintsList';
import { fadeInUp, staggerChildren } from '../utils/animations';

const Dashboard = ({ user, complaints, isLoading, error, onUpdateStatus, onComplaintSubmitted }) => {
  return (
    <motion.div 
      className="space-y-8"
      initial="initial"
      animate="animate"
      variants={staggerChildren}
    >
      {user.role === 'student' && (
        <motion.div variants={fadeInUp}>
          <ComplaintForm 
            user={user} 
            onComplaintSubmitted={onComplaintSubmitted} 
          />
        </motion.div>
      )}
      
      <motion.div variants={fadeInUp}>
        <ComplaintsList 
          complaints={complaints} 
          isLoading={isLoading} 
          error={error} 
          userRole={user.role} 
          onUpdateStatus={onUpdateStatus} 
        />
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;