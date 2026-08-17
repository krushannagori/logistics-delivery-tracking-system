import { useEffect, useRef, useState } from 'react'
import SockJS from 'sockjs-client'
import { Client } from '@stomp/stompjs'

/**
 * Subscribes to /topic/shipment/{trackingNumber} on tracking-service
 * (reached through the API gateway) and streams live status/location
 * updates pushed over STOMP-over-WebSocket.
 */
export function useLiveTracking(trackingNumber) {
  const [update, setUpdate] = useState(null)
  const clientRef = useRef(null)

  useEffect(() => {
    if (!trackingNumber) return

    const wsUrl = import.meta.env.VITE_WS_URL || 'http://localhost:8080/ws'
    const client = new Client({
      webSocketFactory: () => new SockJS(wsUrl),
      reconnectDelay: 5000,
      onConnect: () => {
        client.subscribe(`/topic/shipment/${trackingNumber}`, (message) => {
          setUpdate(JSON.parse(message.body))
        })
      },
    })

    client.activate()
    clientRef.current = client

    return () => {
      client.deactivate()
    }
  }, [trackingNumber])

  return update
}
