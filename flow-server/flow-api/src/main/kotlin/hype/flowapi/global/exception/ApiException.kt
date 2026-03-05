package hype.flowapi.global.exception

import hype.flowapi.global.response.ErrorCode

class ApiException(val errorCode: ErrorCode) : RuntimeException(errorCode.message)