// Corre el modelo en segundo plano para que la pantalla no se congele.
import { WebWorkerMLCEngineHandler } from '@mlc-ai/web-llm'

const handler = new WebWorkerMLCEngineHandler()
self.onmessage = msg => handler.onmessage(msg)
