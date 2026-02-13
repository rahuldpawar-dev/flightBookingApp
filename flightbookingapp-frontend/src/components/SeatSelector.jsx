import React, { useState, useEffect } from 'react';
import { FaPlane } from 'react-icons/fa';

const SeatSelector = ({ passengers, onSeatSelection, occupiedSeats = [] }) => {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const rows = 20; // 20 rows
  const seatsPerRow = ['A', 'B', 'C', 'D', 'E', 'F'];

  const generateSeatNumber = (row, seat) => `${row}${seat}`;

  const isSeatOccupied = (seatNumber) => occupiedSeats.includes(seatNumber);
  const isSeatSelected = (seatNumber) => selectedSeats.includes(seatNumber);

  const handleSeatClick = (seatNumber) => {
    if (isSeatOccupied(seatNumber)) return;

    if (isSeatSelected(seatNumber)) {
      // Deselect seat
      const newSelection = selectedSeats.filter(seat => seat !== seatNumber);
      setSelectedSeats(newSelection);
    } else {
      // Select seat (limit to number of passengers)
      if (selectedSeats.length < passengers.length) {
        const newSelection = [...selectedSeats, seatNumber];
        setSelectedSeats(newSelection);
      }
    }
  };

  useEffect(() => {
    onSeatSelection(selectedSeats);
  }, [selectedSeats, onSeatSelection]);

  const getSeatClass = (seatNumber, seatLetter) => {
    const baseClass = "w-8 h-8 m-1 rounded-md border-2 cursor-pointer flex items-center justify-center text-xs font-bold transition-all duration-200";
    
    if (isSeatOccupied(seatNumber)) {
      return `${baseClass} bg-red-500 text-white border-red-600 cursor-not-allowed`;
    }
    
    if (isSeatSelected(seatNumber)) {
      return `${baseClass} bg-blue-500 text-white border-blue-600 transform scale-110`;
    }
    
    // Window seats (A, F)
    if (seatLetter === 'A' || seatLetter === 'F') {
      return `${baseClass} bg-green-100 border-green-300 hover:bg-green-200 text-green-800`;
    }
    
    // Aisle seats (C, D)
    if (seatLetter === 'C' || seatLetter === 'D') {
      return `${baseClass} bg-blue-100 border-blue-300 hover:bg-blue-200 text-blue-800`;
    }
    
    // Middle seats (B, E)
    return `${baseClass} bg-gray-100 border-gray-300 hover:bg-gray-200 text-gray-800`;
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-4">
          <FaPlane className="text-3xl text-blue-600 mr-2" />
          <h3 className="text-2xl font-bold text-gray-800">Select Your Seats</h3>
        </div>
        <p className="text-gray-600">
          Selected: {selectedSeats.length} / {passengers.length} seats
        </p>
      </div>

      {/* Legend */}
      <div className="flex justify-center space-x-6 mb-6 text-sm">
        <div className="flex items-center">
          <div className="w-4 h-4 bg-green-100 border border-green-300 rounded mr-2"></div>
          <span>Window</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-blue-100 border border-blue-300 rounded mr-2"></div>
          <span>Aisle</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-gray-100 border border-gray-300 rounded mr-2"></div>
          <span>Middle</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-blue-500 border border-blue-600 rounded mr-2"></div>
          <span>Selected</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-red-500 border border-red-600 rounded mr-2"></div>
          <span>Occupied</span>
        </div>
      </div>

      {/* Aircraft Layout */}
      <div className="max-w-md mx-auto bg-gray-50 rounded-lg p-4">
        {/* Cockpit */}
        <div className="text-center mb-4">
          <div className="w-full h-8 bg-gray-300 rounded-t-full flex items-center justify-center">
            <span className="text-xs font-bold text-gray-600">COCKPIT</span>
          </div>
        </div>

        {/* Seat Map */}
        <div className="space-y-2">
          {Array.from({ length: rows }, (_, rowIndex) => {
            const rowNumber = rowIndex + 1;
            return (
              <div key={rowNumber} className="flex items-center justify-center">
                {/* Left side seats (A, B, C) */}
                <div className="flex">
                  {seatsPerRow.slice(0, 3).map(seatLetter => {
                    const seatNumber = generateSeatNumber(rowNumber, seatLetter);
                    return (
                      <button
                        key={seatNumber}
                        onClick={() => handleSeatClick(seatNumber)}
                        className={getSeatClass(seatNumber, seatLetter)}
                        disabled={isSeatOccupied(seatNumber)}
                        title={`Seat ${seatNumber}`}
                      >
                        {seatLetter}
                      </button>
                    );
                  })}
                </div>

                {/* Row number */}
                <div className="mx-4 text-sm font-bold text-gray-600 w-6 text-center">
                  {rowNumber}
                </div>

                {/* Right side seats (D, E, F) */}
                <div className="flex">
                  {seatsPerRow.slice(3, 6).map(seatLetter => {
                    const seatNumber = generateSeatNumber(rowNumber, seatLetter);
                    return (
                      <button
                        key={seatNumber}
                        onClick={() => handleSeatClick(seatNumber)}
                        className={getSeatClass(seatNumber, seatLetter)}
                        disabled={isSeatOccupied(seatNumber)}
                        title={`Seat ${seatNumber}`}
                      >
                        {seatLetter}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Seats Display */}
      {selectedSeats.length > 0 && (
        <div className="mt-6 text-center">
          <h4 className="font-semibold text-gray-800 mb-2">Selected Seats:</h4>
          <div className="flex flex-wrap justify-center gap-2">
            {selectedSeats.map((seat, index) => (
              <span
                key={seat}
                className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-bold"
              >
                {passengers[index]?.fullName}: {seat}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SeatSelector;