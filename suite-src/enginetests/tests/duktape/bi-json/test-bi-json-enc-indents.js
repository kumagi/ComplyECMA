/*---
description: duk bi-json/test-bi-json-enc-indents.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Exercise indent depths with spaces and string gap.  Ensures optimized
 *  indent handling works correctly for all code paths.
 */

/*===
{
  "foo": "bar"
}
{
    "foo": "bar"
}
{
<abcdefghi"foo": "bar"
}
{
  "foo": {
    "foo": "bar"
  }
}
{
    "foo": {
        "foo": "bar"
    }
}
{
<abcdefghi"foo": {
<abcdefghi<abcdefghi"foo": "bar"
<abcdefghi}
}
{
  "foo": {
    "foo": {
      "foo": "bar"
    }
  }
}
{
    "foo": {
        "foo": {
            "foo": "bar"
        }
    }
}
{
<abcdefghi"foo": {
<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi"foo": "bar"
<abcdefghi<abcdefghi}
<abcdefghi}
}
{
  "foo": {
    "foo": {
      "foo": {
        "foo": "bar"
      }
    }
  }
}
{
    "foo": {
        "foo": {
            "foo": {
                "foo": "bar"
            }
        }
    }
}
{
<abcdefghi"foo": {
<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": "bar"
<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi}
<abcdefghi}
}
{
  "foo": {
    "foo": {
      "foo": {
        "foo": {
          "foo": "bar"
        }
      }
    }
  }
}
{
    "foo": {
        "foo": {
            "foo": {
                "foo": {
                    "foo": "bar"
                }
            }
        }
    }
}
{
<abcdefghi"foo": {
<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": "bar"
<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi}
<abcdefghi}
}
{
  "foo": {
    "foo": {
      "foo": {
        "foo": {
          "foo": {
            "foo": "bar"
          }
        }
      }
    }
  }
}
{
    "foo": {
        "foo": {
            "foo": {
                "foo": {
                    "foo": {
                        "foo": "bar"
                    }
                }
            }
        }
    }
}
{
<abcdefghi"foo": {
<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": "bar"
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi}
<abcdefghi}
}
{
  "foo": {
    "foo": {
      "foo": {
        "foo": {
          "foo": {
            "foo": {
              "foo": "bar"
            }
          }
        }
      }
    }
  }
}
{
    "foo": {
        "foo": {
            "foo": {
                "foo": {
                    "foo": {
                        "foo": {
                            "foo": "bar"
                        }
                    }
                }
            }
        }
    }
}
{
<abcdefghi"foo": {
<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": "bar"
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi}
<abcdefghi}
}
{
  "foo": {
    "foo": {
      "foo": {
        "foo": {
          "foo": {
            "foo": {
              "foo": {
                "foo": "bar"
              }
            }
          }
        }
      }
    }
  }
}
{
    "foo": {
        "foo": {
            "foo": {
                "foo": {
                    "foo": {
                        "foo": {
                            "foo": {
                                "foo": "bar"
                            }
                        }
                    }
                }
            }
        }
    }
}
{
<abcdefghi"foo": {
<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": "bar"
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi}
<abcdefghi}
}
{
  "foo": {
    "foo": {
      "foo": {
        "foo": {
          "foo": {
            "foo": {
              "foo": {
                "foo": {
                  "foo": "bar"
                }
              }
            }
          }
        }
      }
    }
  }
}
{
    "foo": {
        "foo": {
            "foo": {
                "foo": {
                    "foo": {
                        "foo": {
                            "foo": {
                                "foo": {
                                    "foo": "bar"
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
{
<abcdefghi"foo": {
<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": "bar"
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi}
<abcdefghi}
}
{
  "foo": {
    "foo": {
      "foo": {
        "foo": {
          "foo": {
            "foo": {
              "foo": {
                "foo": {
                  "foo": {
                    "foo": "bar"
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}
{
    "foo": {
        "foo": {
            "foo": {
                "foo": {
                    "foo": {
                        "foo": {
                            "foo": {
                                "foo": {
                                    "foo": {
                                        "foo": "bar"
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
{
<abcdefghi"foo": {
<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": "bar"
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi}
<abcdefghi}
}
{
  "foo": {
    "foo": {
      "foo": {
        "foo": {
          "foo": {
            "foo": {
              "foo": {
                "foo": {
                  "foo": {
                    "foo": {
                      "foo": "bar"
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}
{
    "foo": {
        "foo": {
            "foo": {
                "foo": {
                    "foo": {
                        "foo": {
                            "foo": {
                                "foo": {
                                    "foo": {
                                        "foo": {
                                            "foo": "bar"
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
{
<abcdefghi"foo": {
<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": "bar"
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi}
<abcdefghi}
}
{
  "foo": {
    "foo": {
      "foo": {
        "foo": {
          "foo": {
            "foo": {
              "foo": {
                "foo": {
                  "foo": {
                    "foo": {
                      "foo": {
                        "foo": "bar"
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}
{
    "foo": {
        "foo": {
            "foo": {
                "foo": {
                    "foo": {
                        "foo": {
                            "foo": {
                                "foo": {
                                    "foo": {
                                        "foo": {
                                            "foo": {
                                                "foo": "bar"
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
{
<abcdefghi"foo": {
<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": "bar"
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi}
<abcdefghi}
}
{
  "foo": {
    "foo": {
      "foo": {
        "foo": {
          "foo": {
            "foo": {
              "foo": {
                "foo": {
                  "foo": {
                    "foo": {
                      "foo": {
                        "foo": {
                          "foo": "bar"
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}
{
    "foo": {
        "foo": {
            "foo": {
                "foo": {
                    "foo": {
                        "foo": {
                            "foo": {
                                "foo": {
                                    "foo": {
                                        "foo": {
                                            "foo": {
                                                "foo": {
                                                    "foo": "bar"
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
{
<abcdefghi"foo": {
<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": "bar"
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi}
<abcdefghi}
}
{
  "foo": {
    "foo": {
      "foo": {
        "foo": {
          "foo": {
            "foo": {
              "foo": {
                "foo": {
                  "foo": {
                    "foo": {
                      "foo": {
                        "foo": {
                          "foo": {
                            "foo": "bar"
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}
{
    "foo": {
        "foo": {
            "foo": {
                "foo": {
                    "foo": {
                        "foo": {
                            "foo": {
                                "foo": {
                                    "foo": {
                                        "foo": {
                                            "foo": {
                                                "foo": {
                                                    "foo": {
                                                        "foo": "bar"
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
{
<abcdefghi"foo": {
<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": "bar"
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi}
<abcdefghi}
}
{
  "foo": {
    "foo": {
      "foo": {
        "foo": {
          "foo": {
            "foo": {
              "foo": {
                "foo": {
                  "foo": {
                    "foo": {
                      "foo": {
                        "foo": {
                          "foo": {
                            "foo": {
                              "foo": "bar"
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}
{
    "foo": {
        "foo": {
            "foo": {
                "foo": {
                    "foo": {
                        "foo": {
                            "foo": {
                                "foo": {
                                    "foo": {
                                        "foo": {
                                            "foo": {
                                                "foo": {
                                                    "foo": {
                                                        "foo": {
                                                            "foo": "bar"
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
{
<abcdefghi"foo": {
<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": "bar"
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi}
<abcdefghi}
}
{
  "foo": {
    "foo": {
      "foo": {
        "foo": {
          "foo": {
            "foo": {
              "foo": {
                "foo": {
                  "foo": {
                    "foo": {
                      "foo": {
                        "foo": {
                          "foo": {
                            "foo": {
                              "foo": {
                                "foo": "bar"
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}
{
    "foo": {
        "foo": {
            "foo": {
                "foo": {
                    "foo": {
                        "foo": {
                            "foo": {
                                "foo": {
                                    "foo": {
                                        "foo": {
                                            "foo": {
                                                "foo": {
                                                    "foo": {
                                                        "foo": {
                                                            "foo": {
                                                                "foo": "bar"
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
{
<abcdefghi"foo": {
<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": "bar"
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi}
<abcdefghi}
}
{
  "foo": {
    "foo": {
      "foo": {
        "foo": {
          "foo": {
            "foo": {
              "foo": {
                "foo": {
                  "foo": {
                    "foo": {
                      "foo": {
                        "foo": {
                          "foo": {
                            "foo": {
                              "foo": {
                                "foo": {
                                  "foo": "bar"
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}
{
    "foo": {
        "foo": {
            "foo": {
                "foo": {
                    "foo": {
                        "foo": {
                            "foo": {
                                "foo": {
                                    "foo": {
                                        "foo": {
                                            "foo": {
                                                "foo": {
                                                    "foo": {
                                                        "foo": {
                                                            "foo": {
                                                                "foo": {
                                                                    "foo": "bar"
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
{
<abcdefghi"foo": {
<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": {
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi"foo": "bar"
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi<abcdefghi}
<abcdefghi<abcdefghi}
<abcdefghi}
}
===*/

function mkobj(n) {
    var obj = { foo: 'bar' };
    while (n-- > 0) {
        obj = { foo: obj };
    }
    return obj;
}

function test() {
    // 0...16 should exercise current code paths sufficiently
    for (var i = 0; i <= 16; i++) {
        print(JSON.stringify(mkobj(i), null, 2));
        print(JSON.stringify(mkobj(i), null, 4));
        print(JSON.stringify(mkobj(i), null, '<abcdefghijklmnopq>'));  // intentionally >10 chars, will be truncated to 10
    }
}

test();


;__ce.end("{\n  \"foo\": \"bar\"\n}\n{\n    \"foo\": \"bar\"\n}\n{\n<abcdefghi\"foo\": \"bar\"\n}\n{\n  \"foo\": {\n    \"foo\": \"bar\"\n  }\n}\n{\n    \"foo\": {\n        \"foo\": \"bar\"\n    }\n}\n{\n<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi\"foo\": \"bar\"\n<abcdefghi}\n}\n{\n  \"foo\": {\n    \"foo\": {\n      \"foo\": \"bar\"\n    }\n  }\n}\n{\n    \"foo\": {\n        \"foo\": {\n            \"foo\": \"bar\"\n        }\n    }\n}\n{\n<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi\"foo\": \"bar\"\n<abcdefghi<abcdefghi}\n<abcdefghi}\n}\n{\n  \"foo\": {\n    \"foo\": {\n      \"foo\": {\n        \"foo\": \"bar\"\n      }\n    }\n  }\n}\n{\n    \"foo\": {\n        \"foo\": {\n            \"foo\": {\n                \"foo\": \"bar\"\n            }\n        }\n    }\n}\n{\n<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": \"bar\"\n<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi}\n<abcdefghi}\n}\n{\n  \"foo\": {\n    \"foo\": {\n      \"foo\": {\n        \"foo\": {\n          \"foo\": \"bar\"\n        }\n      }\n    }\n  }\n}\n{\n    \"foo\": {\n        \"foo\": {\n            \"foo\": {\n                \"foo\": {\n                    \"foo\": \"bar\"\n                }\n            }\n        }\n    }\n}\n{\n<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": \"bar\"\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi}\n<abcdefghi}\n}\n{\n  \"foo\": {\n    \"foo\": {\n      \"foo\": {\n        \"foo\": {\n          \"foo\": {\n            \"foo\": \"bar\"\n          }\n        }\n      }\n    }\n  }\n}\n{\n    \"foo\": {\n        \"foo\": {\n            \"foo\": {\n                \"foo\": {\n                    \"foo\": {\n                        \"foo\": \"bar\"\n                    }\n                }\n            }\n        }\n    }\n}\n{\n<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": \"bar\"\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi}\n<abcdefghi}\n}\n{\n  \"foo\": {\n    \"foo\": {\n      \"foo\": {\n        \"foo\": {\n          \"foo\": {\n            \"foo\": {\n              \"foo\": \"bar\"\n            }\n          }\n        }\n      }\n    }\n  }\n}\n{\n    \"foo\": {\n        \"foo\": {\n            \"foo\": {\n                \"foo\": {\n                    \"foo\": {\n                        \"foo\": {\n                            \"foo\": \"bar\"\n                        }\n                    }\n                }\n            }\n        }\n    }\n}\n{\n<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": \"bar\"\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi}\n<abcdefghi}\n}\n{\n  \"foo\": {\n    \"foo\": {\n      \"foo\": {\n        \"foo\": {\n          \"foo\": {\n            \"foo\": {\n              \"foo\": {\n                \"foo\": \"bar\"\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n}\n{\n    \"foo\": {\n        \"foo\": {\n            \"foo\": {\n                \"foo\": {\n                    \"foo\": {\n                        \"foo\": {\n                            \"foo\": {\n                                \"foo\": \"bar\"\n                            }\n                        }\n                    }\n                }\n            }\n        }\n    }\n}\n{\n<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": \"bar\"\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi}\n<abcdefghi}\n}\n{\n  \"foo\": {\n    \"foo\": {\n      \"foo\": {\n        \"foo\": {\n          \"foo\": {\n            \"foo\": {\n              \"foo\": {\n                \"foo\": {\n                  \"foo\": \"bar\"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n}\n{\n    \"foo\": {\n        \"foo\": {\n            \"foo\": {\n                \"foo\": {\n                    \"foo\": {\n                        \"foo\": {\n                            \"foo\": {\n                                \"foo\": {\n                                    \"foo\": \"bar\"\n                                }\n                            }\n                        }\n                    }\n                }\n            }\n        }\n    }\n}\n{\n<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": \"bar\"\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi}\n<abcdefghi}\n}\n{\n  \"foo\": {\n    \"foo\": {\n      \"foo\": {\n        \"foo\": {\n          \"foo\": {\n            \"foo\": {\n              \"foo\": {\n                \"foo\": {\n                  \"foo\": {\n                    \"foo\": \"bar\"\n                  }\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n}\n{\n    \"foo\": {\n        \"foo\": {\n            \"foo\": {\n                \"foo\": {\n                    \"foo\": {\n                        \"foo\": {\n                            \"foo\": {\n                                \"foo\": {\n                                    \"foo\": {\n                                        \"foo\": \"bar\"\n                                    }\n                                }\n                            }\n                        }\n                    }\n                }\n            }\n        }\n    }\n}\n{\n<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": \"bar\"\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi}\n<abcdefghi}\n}\n{\n  \"foo\": {\n    \"foo\": {\n      \"foo\": {\n        \"foo\": {\n          \"foo\": {\n            \"foo\": {\n              \"foo\": {\n                \"foo\": {\n                  \"foo\": {\n                    \"foo\": {\n                      \"foo\": \"bar\"\n                    }\n                  }\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n}\n{\n    \"foo\": {\n        \"foo\": {\n            \"foo\": {\n                \"foo\": {\n                    \"foo\": {\n                        \"foo\": {\n                            \"foo\": {\n                                \"foo\": {\n                                    \"foo\": {\n                                        \"foo\": {\n                                            \"foo\": \"bar\"\n                                        }\n                                    }\n                                }\n                            }\n                        }\n                    }\n                }\n            }\n        }\n    }\n}\n{\n<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": \"bar\"\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi}\n<abcdefghi}\n}\n{\n  \"foo\": {\n    \"foo\": {\n      \"foo\": {\n        \"foo\": {\n          \"foo\": {\n            \"foo\": {\n              \"foo\": {\n                \"foo\": {\n                  \"foo\": {\n                    \"foo\": {\n                      \"foo\": {\n                        \"foo\": \"bar\"\n                      }\n                    }\n                  }\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n}\n{\n    \"foo\": {\n        \"foo\": {\n            \"foo\": {\n                \"foo\": {\n                    \"foo\": {\n                        \"foo\": {\n                            \"foo\": {\n                                \"foo\": {\n                                    \"foo\": {\n                                        \"foo\": {\n                                            \"foo\": {\n                                                \"foo\": \"bar\"\n                                            }\n                                        }\n                                    }\n                                }\n                            }\n                        }\n                    }\n                }\n            }\n        }\n    }\n}\n{\n<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": \"bar\"\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi}\n<abcdefghi}\n}\n{\n  \"foo\": {\n    \"foo\": {\n      \"foo\": {\n        \"foo\": {\n          \"foo\": {\n            \"foo\": {\n              \"foo\": {\n                \"foo\": {\n                  \"foo\": {\n                    \"foo\": {\n                      \"foo\": {\n                        \"foo\": {\n                          \"foo\": \"bar\"\n                        }\n                      }\n                    }\n                  }\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n}\n{\n    \"foo\": {\n        \"foo\": {\n            \"foo\": {\n                \"foo\": {\n                    \"foo\": {\n                        \"foo\": {\n                            \"foo\": {\n                                \"foo\": {\n                                    \"foo\": {\n                                        \"foo\": {\n                                            \"foo\": {\n                                                \"foo\": {\n                                                    \"foo\": \"bar\"\n                                                }\n                                            }\n                                        }\n                                    }\n                                }\n                            }\n                        }\n                    }\n                }\n            }\n        }\n    }\n}\n{\n<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": \"bar\"\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi}\n<abcdefghi}\n}\n{\n  \"foo\": {\n    \"foo\": {\n      \"foo\": {\n        \"foo\": {\n          \"foo\": {\n            \"foo\": {\n              \"foo\": {\n                \"foo\": {\n                  \"foo\": {\n                    \"foo\": {\n                      \"foo\": {\n                        \"foo\": {\n                          \"foo\": {\n                            \"foo\": \"bar\"\n                          }\n                        }\n                      }\n                    }\n                  }\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n}\n{\n    \"foo\": {\n        \"foo\": {\n            \"foo\": {\n                \"foo\": {\n                    \"foo\": {\n                        \"foo\": {\n                            \"foo\": {\n                                \"foo\": {\n                                    \"foo\": {\n                                        \"foo\": {\n                                            \"foo\": {\n                                                \"foo\": {\n                                                    \"foo\": {\n                                                        \"foo\": \"bar\"\n                                                    }\n                                                }\n                                            }\n                                        }\n                                    }\n                                }\n                            }\n                        }\n                    }\n                }\n            }\n        }\n    }\n}\n{\n<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": \"bar\"\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi}\n<abcdefghi}\n}\n{\n  \"foo\": {\n    \"foo\": {\n      \"foo\": {\n        \"foo\": {\n          \"foo\": {\n            \"foo\": {\n              \"foo\": {\n                \"foo\": {\n                  \"foo\": {\n                    \"foo\": {\n                      \"foo\": {\n                        \"foo\": {\n                          \"foo\": {\n                            \"foo\": {\n                              \"foo\": \"bar\"\n                            }\n                          }\n                        }\n                      }\n                    }\n                  }\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n}\n{\n    \"foo\": {\n        \"foo\": {\n            \"foo\": {\n                \"foo\": {\n                    \"foo\": {\n                        \"foo\": {\n                            \"foo\": {\n                                \"foo\": {\n                                    \"foo\": {\n                                        \"foo\": {\n                                            \"foo\": {\n                                                \"foo\": {\n                                                    \"foo\": {\n                                                        \"foo\": {\n                                                            \"foo\": \"bar\"\n                                                        }\n                                                    }\n                                                }\n                                            }\n                                        }\n                                    }\n                                }\n                            }\n                        }\n                    }\n                }\n            }\n        }\n    }\n}\n{\n<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": \"bar\"\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi}\n<abcdefghi}\n}\n{\n  \"foo\": {\n    \"foo\": {\n      \"foo\": {\n        \"foo\": {\n          \"foo\": {\n            \"foo\": {\n              \"foo\": {\n                \"foo\": {\n                  \"foo\": {\n                    \"foo\": {\n                      \"foo\": {\n                        \"foo\": {\n                          \"foo\": {\n                            \"foo\": {\n                              \"foo\": {\n                                \"foo\": \"bar\"\n                              }\n                            }\n                          }\n                        }\n                      }\n                    }\n                  }\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n}\n{\n    \"foo\": {\n        \"foo\": {\n            \"foo\": {\n                \"foo\": {\n                    \"foo\": {\n                        \"foo\": {\n                            \"foo\": {\n                                \"foo\": {\n                                    \"foo\": {\n                                        \"foo\": {\n                                            \"foo\": {\n                                                \"foo\": {\n                                                    \"foo\": {\n                                                        \"foo\": {\n                                                            \"foo\": {\n                                                                \"foo\": \"bar\"\n                                                            }\n                                                        }\n                                                    }\n                                                }\n                                            }\n                                        }\n                                    }\n                                }\n                            }\n                        }\n                    }\n                }\n            }\n        }\n    }\n}\n{\n<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": \"bar\"\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi}\n<abcdefghi}\n}\n{\n  \"foo\": {\n    \"foo\": {\n      \"foo\": {\n        \"foo\": {\n          \"foo\": {\n            \"foo\": {\n              \"foo\": {\n                \"foo\": {\n                  \"foo\": {\n                    \"foo\": {\n                      \"foo\": {\n                        \"foo\": {\n                          \"foo\": {\n                            \"foo\": {\n                              \"foo\": {\n                                \"foo\": {\n                                  \"foo\": \"bar\"\n                                }\n                              }\n                            }\n                          }\n                        }\n                      }\n                    }\n                  }\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n}\n{\n    \"foo\": {\n        \"foo\": {\n            \"foo\": {\n                \"foo\": {\n                    \"foo\": {\n                        \"foo\": {\n                            \"foo\": {\n                                \"foo\": {\n                                    \"foo\": {\n                                        \"foo\": {\n                                            \"foo\": {\n                                                \"foo\": {\n                                                    \"foo\": {\n                                                        \"foo\": {\n                                                            \"foo\": {\n                                                                \"foo\": {\n                                                                    \"foo\": \"bar\"\n                                                                }\n                                                            }\n                                                        }\n                                                    }\n                                                }\n                                            }\n                                        }\n                                    }\n                                }\n                            }\n                        }\n                    }\n                }\n            }\n        }\n    }\n}\n{\n<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": {\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi\"foo\": \"bar\"\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi<abcdefghi}\n<abcdefghi<abcdefghi}\n<abcdefghi}\n}\n");
