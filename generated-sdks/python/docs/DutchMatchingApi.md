# arbiboard_sdk.DutchMatchingApi
Official Python SDK for ArbiBoard API

All URIs are relative to *https://api.arbiboard.app*

Method | HTTP request | Description
------------- | ------------- | -------------
[**calculate_dutch_stakes**](DutchMatchingApi.md#calculate_dutch_stakes) | **POST** /matcher/calculate | Calcola stakes Dutch Matching


# **calculate_dutch_stakes**
> CalculateDutchStakes200Response calculate_dutch_stakes(dutch_stakes)

Calcola stakes Dutch Matching

Calcola le stakes ottimali per arbitraggio usando algoritmi avanzati

### Example

* Api Key Authentication (ApiKeyAuth):

```python
import arbiboard_sdk
from arbiboard_sdk.models.calculate_dutch_stakes200_response import CalculateDutchStakes200Response
from arbiboard_sdk.models.dutch_stakes import DutchStakes
from arbiboard_sdk.rest import ApiException
from pprint import pprint

# Defining the host is optional and defaults to https://api.arbiboard.app
# See configuration.py for a list of all supported configuration parameters.
configuration = arbiboard_sdk.Configuration(
    host = "https://api.arbiboard.app"
)

# The client must configure the authentication and authorization parameters
# in accordance with the API server security policy.
# Examples for each auth method are provided below, use the example that
# satisfies your auth use case.

# Configure API key authorization: ApiKeyAuth
configuration.api_key['ApiKeyAuth'] = os.environ["API_KEY"]

# Uncomment below to setup prefix (e.g. Bearer) for API key, if needed
# configuration.api_key_prefix['ApiKeyAuth'] = 'Bearer'

# Enter a context with an instance of the API client
with arbiboard_sdk.ApiClient(configuration) as api_client:
    # Create an instance of the API class
    api_instance = arbiboard_sdk.DutchMatchingApi(api_client)
    dutch_stakes = arbiboard_sdk.DutchStakes() # DutchStakes | 

    try:
        # Calcola stakes Dutch Matching
        api_response = api_instance.calculate_dutch_stakes(dutch_stakes)
        print("The response of DutchMatchingApi->calculate_dutch_stakes:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling DutchMatchingApi->calculate_dutch_stakes: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **dutch_stakes** | [**DutchStakes**](DutchStakes.md)|  | 

### Return type

[**CalculateDutchStakes200Response**](CalculateDutchStakes200Response.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Stakes calcolate con successo |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

