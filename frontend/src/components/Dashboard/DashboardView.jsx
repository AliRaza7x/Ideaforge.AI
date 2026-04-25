import ProductBreakdownCard from './ProductBreakdownCard';
import ExecutionPlanCard from './ExecutionPlanCard';
import MonetizationCard from './MonetizationCard';
import MVPBuilderCard from './MVPBuilderCard';
import IdeaScore from './IdeaScore';

const DashboardView = ({ data }) => {
  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Idea Score — full width banner at top */}
      {data.ideaScore && (
        <div className="animate-fade-in" style={{ animationDelay: '0ms' }}>
          <IdeaScore score={data.ideaScore} />
        </div>
      )}

      {/* 2-column grid for the main cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        <div className="space-y-6 lg:space-y-8">
          <div className="animate-fade-in" style={{ animationDelay: '100ms' }}>
            <ProductBreakdownCard data={data.productBreakdown} />
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
            <MonetizationCard data={data.monetization} />
          </div>
        </div>
        <div className="space-y-6 lg:space-y-8 flex flex-col">
          <div className="animate-fade-in" style={{ animationDelay: '150ms' }}>
            <ExecutionPlanCard data={data.executionPlan} />
          </div>
          <div className="animate-fade-in flex-1" style={{ animationDelay: '250ms' }}>
            <MVPBuilderCard data={data.mvpBuilder} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
