import React from "react";
import {
  AlertTriangle,
  MapPin,
  Loader,
  Navigation,
  Phone,
  CheckCircle,
  XCircle,
} from "lucide-react";

export interface Unit {
  id: number;
  name: string;
  type: string;
  address: string;
  phone: string;
  distance: number;
  availableSlots: number;
}

export interface ReservationStatus {
  success: boolean;
  unit: Unit;
  message: string;
  protocol: string | null;
}

export interface UrgencyResult {
  type: string;
  title: string;
  description: string;
  color: string;
  nextSteps: string[];
}

interface Props {
  result: UrgencyResult;
  nearbyUnits: Unit[];
  loadingReservation: boolean;
  reservationStatus: ReservationStatus | null;
  onNewConsult: () => void;
  onReserve: () => void;
  onOpenMaps: () => void;
  loadingLocation: boolean;
}

const Step5Result: React.FC<Props> = ({
  result,
  nearbyUnits,
  loadingReservation,
  reservationStatus,
  onNewConsult,
  onReserve,
  onOpenMaps,
  loadingLocation,
}) => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">Triagem Concluída</h2>
        <div className="w-16 h-1 bg-white/30 mx-auto"></div>
      </div>

      {/* Box principal */}
      <div className={`${result.color} text-white p-6 rounded-lg text-center`}>
        <AlertTriangle size={32} className="mx-auto mb-3" />
        <div className="text-sm font-semibold mb-2">{result.type}</div>
        <h3 className="text-xl font-bold mb-2">{result.title}</h3>
        <p className="text-sm opacity-90">{result.description}</p>
      </div>

      {/* Próximos passos */}
      <div className="bg-blue-50 p-6 rounded-lg">
        <div className="flex items-center space-x-2 mb-4">
          <MapPin size={20} className="text-blue-600" />
          <span className="font-semibold text-gray-700">Próximos passos:</span>
        </div>
        <div className="space-y-2">
          {result.nextSteps.map((step, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5">
                {index + 1}
              </div>
              <span className="text-gray-700">{step}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Botões */}
      <div className="flex space-x-3">
        <button
          onClick={onNewConsult}
          className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Nova Consulta
        </button>

        <button
          onClick={onReserve}
          disabled={loadingReservation || !nearbyUnits.length}
          className="flex-1 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loadingReservation ? (
            <>
              <Loader size={16} className="animate-spin" />
              <span>Reservando...</span>
            </>
          ) : (
            <>
              <Phone size={16} />
              <span>Avisar que estou a caminho</span>
            </>
          )}
        </button>
      </div>

      {/* Status da reserva */}
      {reservationStatus && (
        <div
          className={`p-4 rounded-lg ${
            reservationStatus.success
              ? "bg-green-50 border border-green-200"
              : "bg-red-50 border border-red-200"
          }`}
        >
          <div className="flex items-center space-x-2 mb-2">
            {reservationStatus.success ? (
              <CheckCircle size={20} className="text-green-600" />
            ) : (
              <XCircle size={20} className="text-red-600" />
            )}
            <span
              className={`font-semibold ${
                reservationStatus.success ? "text-green-700" : "text-red-700"
              }`}
            >
              {reservationStatus.success
                ? "Reserva Confirmada!"
                : "Reserva Não Disponível"}
            </span>
          </div>
          <p
            className={`text-sm ${
              reservationStatus.success ? "text-green-600" : "text-red-600"
            }`}
          >
            {reservationStatus.message}
          </p>
          {reservationStatus.success && (
            <div className="mt-3 p-3 bg-white rounded border text-sm">
              <strong>Protocolo:</strong> {reservationStatus.protocol}
              <br />
              <strong>Unidade:</strong> {reservationStatus.unit.name}
              <br />
              <strong>Endereço:</strong> {reservationStatus.unit.address}
              <br />
              <strong>Telefone:</strong> {reservationStatus.unit.phone}
              <br />
              <strong>Distância:</strong>{" "}
              {reservationStatus.unit.distance?.toFixed(1)} km
            </div>
          )}
        </div>
      )}

      {/* Google Maps */}
      <div className="bg-green-50 p-4 rounded-lg">
        <button
          onClick={onOpenMaps}
          disabled={loadingLocation}
          className="w-full flex items-center justify-center space-x-2 text-green-600 hover:text-green-700 transition-colors disabled:opacity-50"
        >
          {loadingLocation ? (
            <>
              <Loader size={16} className="animate-spin" />
              <span className="text-sm font-medium">Obtendo localização...</span>
            </>
          ) : (
            <>
              <Navigation size={16} />
              <span className="text-sm font-medium">
                Encontrar Unidade no Mapa
              </span>
            </>
          )}
        </button>

        {nearbyUnits.length > 0 && (
          <div className="mt-4 space-y-2">
            <div className="text-xs text-gray-600 font-medium">
              Unidades próximas:
            </div>
            {nearbyUnits.slice(0, 3).map((unit) => (
              <div
                key={unit.id}
                className="text-xs text-gray-600 flex justify-between items-center"
              >
                <div>
                  <span className="font-medium">{unit.name}</span> ({unit.type})
                  <div className="text-gray-500">
                    {unit.distance?.toFixed(1)} km
                  </div>
                </div>
                <div
                  className={`px-2 py-1 rounded text-xs ${
                    unit.availableSlots > 0
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {unit.availableSlots > 0
                    ? `${unit.availableSlots} vagas`
                    : "Lotada"}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="text-center text-xs text-gray-500">
        🔒 Seus dados estão seguros e protegidos | Sistema certificado para uso
        médico
      </div>
    </div>
  );
};

export default Step5Result;
