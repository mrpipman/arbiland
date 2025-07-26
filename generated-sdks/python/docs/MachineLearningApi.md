# arbiboard_sdk.MachineLearningApi
Official Python SDK for ArbiBoard API

All URIs are relative to *https://api.arbiboard.app*

Method | HTTP request | Description
------------- | ------------- | -------------
[**predict_probability**](MachineLearningApi.md#predict_probability) | **POST** /predict-probability | Predizioni ML per True Probability


# **predict_probability**
> MLPrediction predict_probability(predict_probability_request)

Predizioni ML per True Probability

Genera predizioni di probabilità reali usando modelli LSTM, MLP e Isolation Forest

### Example

* Api Key Authentication (ApiKeyAuth):

```python
import arbiboard_sdk
from arbiboard_sdk.models.ml_prediction import MLPrediction
from arbiboard_sdk.models.predict_probability_request import PredictProbabilityRequest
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
    api_instance = arbiboard_sdk.MachineLearningApi(api_client)
    predict_probability_request = arbiboard_sdk.PredictProbabilityRequest() # PredictProbabilityRequest | 

    try:
        # Predizioni ML per True Probability
        api_response = api_instance.predict_probability(predict_probability_request)
        print("The response of MachineLearningApi->predict_probability:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling MachineLearningApi->predict_probability: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **predict_probability_request** | [**PredictProbabilityRequest**](PredictProbabilityRequest.md)|  | 

### Return type

[**MLPrediction**](MLPrediction.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Predizioni generate con successo |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

