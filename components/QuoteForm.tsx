import React, { useState } from 'react';
import { ChevronRight, FileText, Send } from 'lucide-react';

export const QuoteForm: React.FC = () => {
  const [formState, setFormState] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dob: '',
    bestTime: 'Morning',
    types: {
      home: false,
      auto: false,
      business: false,
      umbrella: false,
      toys: false,
      landlord: false,
    },
    currentCarrier: '',
    isBundled: 'No',
    frustration: '',
    workingWithAgent: 'No',
    residentAddress: '',
    mailingAddress: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormState(prev => ({
      ...prev,
      types: { ...prev.types, [name]: checked }
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your request! Zack McGonigle will contact you shortly.");
  };

  return (
    <div id="quote-form" className="bg-blue-800 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gray-900 p-8 text-center border-b-4 border-red-600">
             <h2 className="text-3xl font-bold text-white mb-2">Request Your Quote</h2>
             <p className="text-gray-300">Fill out the form below and we will shop our network of 25+ carriers to find your best rate.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-8 space-y-8">
            
            {/* Section 1 */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900 border-b pb-2 flex items-center">
                <span className="bg-blue-800 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-2">1</span>
                Contact Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" name="firstName" placeholder="First Name" required 
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                  value={formState.firstName} onChange={handleInputChange}
                />
                <input 
                  type="text" name="lastName" placeholder="Last Name" required 
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                  value={formState.lastName} onChange={handleInputChange}
                />
                <input 
                  type="email" name="email" placeholder="Email Address" required 
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                  value={formState.email} onChange={handleInputChange}
                />
                <input 
                  type="tel" name="phone" placeholder="Phone Number" required 
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                  value={formState.phone} onChange={handleInputChange}
                />
                
                <div className="relative">
                  <label htmlFor="dob" className="absolute -top-2 left-3 bg-white px-1 text-xs font-bold text-gray-500">Date of Birth</label>
                  <input 
                    type="date" 
                    name="dob" 
                    id="dob"
                    required 
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                    value={formState.dob} 
                    onChange={handleInputChange}
                  />
                </div>

                <div className="relative">
                  <label htmlFor="bestTime" className="absolute -top-2 left-3 bg-white px-1 text-xs font-bold text-gray-500">Best Time to Call</label>
                  <select 
                    name="bestTime"
                    id="bestTime" 
                    className="w-full p-3 border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-blue-800"
                    value={formState.bestTime} onChange={handleInputChange}
                  >
                    <option>Morning</option>
                    <option>Afternoon</option>
                    <option>Evening</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900 border-b pb-2 flex items-center">
                <span className="bg-blue-800 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-2">2</span>
                Insurance Needs
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <label className="flex items-center space-x-3 p-3 border rounded-md hover:bg-gray-50 cursor-pointer transition-colors">
                  <input type="checkbox" name="home" className="h-5 w-5 text-blue-800" onChange={handleCheckboxChange} />
                  <span>Homeowners / Renters</span>
                </label>
                <label className="flex items-center space-x-3 p-3 border rounded-md hover:bg-gray-50 cursor-pointer transition-colors">
                  <input type="checkbox" name="auto" className="h-5 w-5 text-blue-800" onChange={handleCheckboxChange} />
                  <span>Auto (Personal)</span>
                </label>
                <label className="flex items-center space-x-3 p-3 border rounded-md hover:bg-gray-50 cursor-pointer transition-colors">
                  <input type="checkbox" name="business" className="h-5 w-5 text-blue-800" onChange={handleCheckboxChange} />
                  <span>Business / Commercial</span>
                </label>
                <label className="flex items-center space-x-3 p-3 border rounded-md hover:bg-gray-50 cursor-pointer transition-colors">
                  <input type="checkbox" name="umbrella" className="h-5 w-5 text-blue-800" onChange={handleCheckboxChange} />
                  <span>Umbrella / Liability</span>
                </label>
                <label className="flex items-center space-x-3 p-3 border rounded-md hover:bg-gray-50 cursor-pointer transition-colors">
                  <input type="checkbox" name="toys" className="h-5 w-5 text-blue-800" onChange={handleCheckboxChange} />
                  <span>RV / Boat / Toys</span>
                </label>
                <label className="flex items-center space-x-3 p-3 border rounded-md hover:bg-gray-50 cursor-pointer transition-colors">
                  <input type="checkbox" name="landlord" className="h-5 w-5 text-blue-800" onChange={handleCheckboxChange} />
                  <span>Landlord / Investment Property</span>
                </label>
              </div>
            </div>

            {/* Section 3 */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900 border-b pb-2 flex items-center">
                <span className="bg-blue-800 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-2">3</span>
                Current Policy Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" name="currentCarrier" placeholder="Current Insurance Company" 
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-800"
                  value={formState.currentCarrier} onChange={handleInputChange}
                />
                <select 
                  name="isBundled" 
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-800"
                  value={formState.isBundled} onChange={handleInputChange}
                >
                  <option value="No">Do you bundle Home & Auto? (No)</option>
                  <option value="Yes">Do you bundle Home & Auto? (Yes)</option>
                </select>
              </div>
              <textarea 
                name="frustration" 
                placeholder="Additional comments or specific requirements..." 
                className="w-full p-3 border border-gray-300 rounded-md h-24 focus:ring-2 focus:ring-blue-800"
                value={formState.frustration} onChange={handleInputChange}
              />
            </div>

            {/* Section 4 */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900 border-b pb-2 flex items-center">
                <span className="bg-blue-800 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-2">4</span>
                Final Details
              </h3>
              
              <div className="space-y-4">
                <select 
                  name="workingWithAgent" 
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-800"
                  value={formState.workingWithAgent} onChange={handleInputChange}
                >
                  <option value="No">Are you currently working with another agent?</option>
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative">
                    <label htmlFor="residentAddress" className="block text-sm font-medium text-gray-700 mb-1">Full Resident Address</label>
                    <input 
                      type="text" 
                      id="residentAddress"
                      name="residentAddress" 
                      placeholder="Street, City, State, Zip" 
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-800"
                      value={formState.residentAddress} onChange={handleInputChange}
                    />
                  </div>
                  
                  <div className="relative">
                    <label htmlFor="mailingAddress" className="block text-sm font-medium text-gray-700 mb-1">Mailing Address</label>
                    <input 
                      type="text" 
                      id="mailingAddress"
                      name="mailingAddress" 
                      placeholder="Street, City, State, Zip (if different)" 
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-800"
                      value={formState.mailingAddress} onChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full bg-red-700 hover:bg-red-800 text-white font-bold text-xl py-4 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center"
            >
              <Send className="w-6 h-6 mr-2" /> SUBMIT QUOTE REQUEST
            </button>
            <div className="flex items-center justify-center text-gray-500 text-xs mt-4">
              <FileText className="w-3 h-3 mr-1" />
              <span>Your information is secure. Zack McGonigle respects your privacy.</span>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};